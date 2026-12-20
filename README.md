# Aina Noor: A Cinematic Portfolio

The portfolio of Aina Noor, senior digital marketer (Meta Ads, social media, creative strategy). It is built like a film: a countdown leader, opening titles, scenes 00–08 and end credits.

- **Stack:** Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · GSAP and Lenis (loaded lazily)
- **Hosting:** GitHub Pages, deployed by GitHub Actions on every push to `main`
- **Still to send:** see [`TODO-CONTENT.md`](./TODO-CONTENT.md)

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run lint
```

## Where things live

| What | Where |
|---|---|
| All text, numbers and links | `src/content/` (one file per topic) |
| Contact details, feature flags | `src/content/site.ts` |
| Case studies (the five "feature presentations") | `src/content/caseStudies.ts` |
| Chart data (exact daily values from the screenshots) | `src/content/charts.ts` |
| Proof screenshots and their captions | `src/content/proofs.ts` + `assets/proof/` |
| Headline numbers (Box Office) | `src/content/metrics.ts` |
| Brands, experience, tools, testimonials | `brands.ts`, `experience.ts`, `tools.ts`, `testimonials.ts` |
| Scenes (home page sections) | `src/components/scenes/` |
| Colours, type, grain, global CSS | `src/app/globals.css` |

### The honesty rules (please keep them)

- Every number has a tag: **VERIFIED** (a screenshot backs it) or **AS REPORTED** (the client's figure).
- Never add metrics, clients, logos, testimonials or certifications that aren't real.
- Proof screenshots are published exactly as received: no edits, no filters.
- Chart totals must match the screenshots. `src/content/charts.ts` stops the build if a total is wrong. A day with no delivery is `null` (drawn as a gap), never `0`.
- `assets/reference-private/` holds the CV, which has a third party's phone number in it. It is git-ignored and must never be committed.

## Common edits

**Change a number or sentence.** Edit the file in `src/content/` and push. That's it.

**Add proof screenshots.**
1. Put the PNG in `assets/proof/`.
2. Run `node scripts/prepare-assets.mjs`. It copies the original byte-for-byte to `public/proof/` and makes a resized WebP preview in `public/proof/thumbs/` (no filters).
3. Add an entry in `src/content/proofs.ts` (id = file name, real width and height, a "What it proves" caption).
4. Reference the id from a case study.

**Add a case study.** Copy one of the entries in `src/content/caseStudies.ts`, give it a new `slug`, and fill in the chapters and blocks. The page `/work/<slug>/`, its poster, the sitemap entry and "Up next" are all generated from that list. Then make its share image (below).

**Show testimonials.** Fill `src/content/testimonials.ts` with real quotes, remove `placeholder: true`, and set `SHOW_TESTIMONIALS = true` in `site.ts`.

**Show the CV download.** Add `public/aina-noor-cv.pdf` (a version without the reference's phone number) and set `CV_AVAILABLE = true`.

**Replace the portrait.** Swap `assets/photos/aina-noor-portrait.png` (transparent PNG) and run `node scripts/prepare-assets.mjs`.

**Regenerate the share (OG) images** after changing a case title or KPI. Update the list at the top of `scripts/make-og.mjs` (the template is `scripts/og-template.html`), then run it with a globally installed Playwright (`npm i -g playwright && npx playwright install chromium`):
```bash
NODE_PATH=$(npm root -g) node scripts/make-og.mjs
```
The images are written to `public/og/`.

## Settings (environment variables)

All are optional. For the live site, set them as **repository variables** (GitHub → Settings → Secrets and variables → Actions → Variables tab). The deploy workflow passes them to the build. For local testing, put them in `.env.local`.

| Variable | What it does | If it's empty |
|---|---|---|
| `NEXT_PUBLIC_BOOKING_URL` | Calendly or Cal.com link for "Book a call" | Opens WhatsApp with a prefilled message |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form id for "Send a brief" | Opens the visitor's email app with the brief filled in |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement id (`G-…`) | No analytics script is loaded |
| `NEXT_PUBLIC_SITE_URL` | Full site URL, used for canonical links, sitemap and share images | The workflow uses `https://<owner>.github.io/<repo>` |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path the site is served from | Set by the workflow to `/<repo>` |

If you move to a custom domain: set `NEXT_PUBLIC_SITE_URL` to the domain, and change `NEXT_PUBLIC_BASE_PATH` in `.github/workflows/deploy.yml` to an empty string.

## Deploying

Push to `main`. The **Deploy to GitHub Pages** workflow builds the site and publishes it, usually within about two minutes. You can also run it by hand from the Actions tab.

First time only: in the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

## Performance and accessibility notes

- GSAP and Lenis are loaded after the page is interactive, so the first load stays small (about 150 KB of gzipped JavaScript for modern browsers).
- Under `prefers-reduced-motion`, the leader, smooth scroll, pinning and reveals are all off, and every element is visible straight away. With JavaScript off, the site still reads top to bottom.
- The film grain animates only on desktop; on phones it is still.
- Small grey and vermilion text uses slightly darker shades than the brand palette (`--graphite-text`, `--vermilion-deep`) so it passes WCAG AA contrast.

## Fonts

- **Gambetta** and **General Sans** by Indian Type Foundry, from [Fontshare](https://www.fontshare.com). They are free for personal and commercial use under the ITF Free Font License, and are self-hosted in `src/fonts/`.
- **IBM Plex Mono** (SIL Open Font License), from Fontsource.
