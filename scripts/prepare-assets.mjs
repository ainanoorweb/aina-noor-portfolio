// Copies proof screenshots (untouched) and builds responsive portrait sizes.
// Run: node scripts/prepare-assets.mjs
import sharp from "sharp";
import { readdirSync, copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const proofSrc = path.join(root, "assets/proof");
const proofOut = path.join(root, "public/proof");
const thumbOut = path.join(proofOut, "thumbs");
mkdirSync(thumbOut, { recursive: true });

for (const f of readdirSync(proofSrc).filter((f) => f.endsWith(".png"))) {
  // Original file, byte-for-byte (used in the lightbox).
  copyFileSync(path.join(proofSrc, f), path.join(proofOut, f));
  // Downscaled preview for inline storyboard use: same pixels, smaller size, no filters.
  await sharp(path.join(proofSrc, f))
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(thumbOut, f.replace(/\.png$/, ".webp")));
  const m = await sharp(path.join(proofSrc, f)).metadata();
  console.log(f, m.width, m.height);
}

const portrait = path.join(root, "assets/photos/aina-noor-portrait.png");
const photoOut = path.join(root, "public/photos");
mkdirSync(photoOut, { recursive: true });
for (const w of [480, 800, 1100]) {
  const base = path.join(photoOut, `aina-noor-portrait-${w}`);
  await sharp(portrait).resize({ width: w }).avif({ quality: 60 }).toFile(`${base}.avif`);
  await sharp(portrait).resize({ width: w }).webp({ quality: 80, alphaQuality: 90 }).toFile(`${base}.webp`);
}
await sharp(portrait).resize({ width: 800 }).png({ compressionLevel: 9 }).toFile(path.join(photoOut, "aina-noor-portrait-800.png"));
console.log("done");
