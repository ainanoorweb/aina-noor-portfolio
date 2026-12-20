// Renders static 1200x630 OG images into public/og/ with Playwright. Run: node scripts/make-og.mjs
import { createRequire } from "node:module";
// Uses the machine-wide Playwright (run with NODE_PATH=$(npm root -g)) so it is not a project dependency.
const { chromium } = createRequire(import.meta.url)("playwright");
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tpl = "file://" + path.join(root, "scripts/og-template.html");
const cases = [
  ["zyphor-group", "Ramadan Rush", "Zyphor Group", "877 chats @ Rs 5.06 · verified"],
  ["kashan-bangles", "The Test", "Kashan Bangles", "43% cheaper per chat · verified"],
  ["aqua-dental-supplier", "The First Client", "Aqua Dental Supplier", "Leads 5 → 60 a day · as reported"],
  ["laatu-lifestyles", "The Combo Deal", "Laatu Lifestyles", "48 chats @ Rs 26.47 · verified"],
  ["education", "The Classroom", "Developers Point + C-Tech", "Admissions & training · 2018 → now"],
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(tpl);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og/og-home.png") });
for (const [slug, film, client, kpi] of cases) {
  await page.goto(tpl);
  await page.evaluate(([film, client, kpi]) => {
    document.getElementById("kicker").textContent = "A feature presentation · " + client;
    document.getElementById("right").textContent = "Aina Noor";
    document.getElementById("title").innerHTML = `<em style="color:#161513;font-style:italic">${film}</em>`;
    document.getElementById("title").style.setProperty("--size", "132px");
    document.getElementById("kpi").textContent = kpi;
    document.getElementById("foot").textContent = "Directed by Aina Noor · Case study";
    document.getElementById("portrait").style.height = "430px";
    document.getElementById("portrait").style.opacity = "0.9";
  }, [film, client, kpi]);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, `public/og/og-${slug}.png`) });
}
await browser.close();
console.log("OG images written");
