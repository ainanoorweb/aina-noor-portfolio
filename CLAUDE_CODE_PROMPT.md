# Build Brief: "Aina Noor: A Cinematic Portfolio"
### For Claude Code. Read this whole file first, then `portfolio-content.md`, then look at every image in `assets/`.

---

## 0. Ground rules (read before anything else)

1. **Source of truth:** all facts, numbers, names and dates come from `portfolio-content.md` and the screenshots in `assets/proof/`. **Never invent** metrics, clients, testimonials, logos or certifications. If something is missing, use a visible `[[TBD: …]]` placeholder in development, hide it in production, and list it in `TODO-CONTENT.md`.
2. **Honesty labels:** every number shown on the site falls into one of these types:
   - **Verified**: backed by a screenshot in `assets/proof/`. It gets a `VIEW PROOF` button.
   - **As reported**: Aina's own figure with no screenshot (Aqua Dental, Zyphor Gems' 85% order rate). It gets a small mono tag `AS REPORTED`.
   - Brands with no data ("Also on the reel") show **no numbers at all**.
3. **Charts:** all charts are rebuilt as clean SVG from the JSON data in `portfolio-content.md`. Daily values were read off Meta's charts, so they are approximate, but **totals must match the screenshots exactly**. Don't scale, smooth or "improve" values; make the *design* beautiful, not the data.
4. **Private file:** `assets/reference-private/` must **never** be committed or published. Add it to `.gitignore` in step 1.
5. Copy may be sharpened (punchy, confident), but the meaning and facts stay the same.
6. Work in the phases in §12. After each phase, run the site, summarise what changed, list assumptions, then continue. Only stop and ask if you are truly blocked.

---

## 1. The concept: "The Funnel, as a Film"

The visitor doesn't browse a portfolio; they **watch a feature presentation** about how Aina turns ad spend into real buyers.

- **Narrative spine:** scrolling moves down the marketing funnel, from **Awareness → Consideration → Conversion → Action**. That's the same journey she takes her clients' customers on.
- **Structure:** every section is a numbered **Scene** with its own pacing and transition.
- **Tone:** confident, warm, precise. Think film title sequences (Saul Bass, A24 trailers, Criterion menus) crossed with an editorial magazine printed on warm paper. Not sci-fi, neon, gaming or "startup".
- **Her positioning:** *"I help brands and businesses turn ad spend into profitable growth."* Key beliefs to weave in:
  - analyse the business first
  - follow new trends
  - test diverse creatives
  - real profit over screen numbers
  - "I treat your money like my own"

---

## 2. Design system: "Daylight Edition" (light, editorial, cinematic)

### 2.1 Color tokens (CSS variables, mapped into Tailwind)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F2EDE4` | Main background (warm off-white, never pure #FFF) |
| `--paper-2` | `#E9E2D6` | Cards, raised surfaces, chart panels |
| `--ink` | `#161513` | Primary text, chart lines, the "ink-out" scene background |
| `--graphite` | `#7A756C` | Secondary text, labels, gridlines |
| `--vermilion` | `#D9401C` | THE accent: CTAs, key numbers, peak dots, focus rings |
| `--slate` | `#3A4A5C` | Secondary data series, image tint, subtle washes |
| `--rule` | `#CFC6B8` | Hairlines, dividers |

**Rules**
- Paper covers about 80% of every screen. Vermilion is precious: at most 1–2 accents per viewport.
- One **"ink-out"** scene (Scene 04, Box Office) flips to an Ink background with Paper text, like the lights going down for the big moment.
- Every text/background pair must pass WCAG AA.
- Banned: purple/blue gradients, neon, glassmorphism, drop-shadow-heavy cards.

### 2.2 Typography: exactly three families
| Role | Font | Source | Use |
|---|---|---|---|
| Display | **Gambetta** (editorial serif, variable) | Fontshare (free) | Hero, scene titles, big numbers, quotes. Italic for emotional words. |
| Text / UI | **General Sans** | Fontshare (free) | Body, buttons, forms |
| Mono | **IBM Plex Mono** | Google Fonts | Timecodes, labels, metric captions, credits roles |

- Download the woff2 files into `src/fonts/` and load them with `next/font/local`. Preload the display font.
- **Display:** fluid `clamp()` sizes; the hero can reach ~15vw. Line-height 0.92, tracking −0.02em.
- **Body:** 17–19px, line-height 1.6, max width 62ch.
- **Mono:** uppercase, 11–13px, tracking 0.12em. Numbers use tabular figures.
- Banned: Inter, Poppins, Montserrat, Space Grotesk, Roboto, Syne, Clash Display.

### 2.3 Texture & light
- **Paper grain:** a fixed overlay at 3–5% opacity (SVG `feTurbulence`), static or slowly stepping at about 8fps.
- **Letterbox rules:** two thin ink bars (top and bottom, 2–3px, with ~6vh of paper margin) that slide in during scene transitions, like a film frame.
- **Images:** a consistent duotone (Ink shadows, Paper highlights) or a slate tint. Proof screenshots are **never** filtered, because proof must look like proof.

### 2.4 Motion principles
- Easing: `cubic-bezier(0.76, 0, 0.24, 1)` for wipes and cuts; `expo.out` for reveals. No bounce, no wobble.
- Durations 0.6–1.2s. Scroll-scrubbed sequences follow the scroll.
- Text reveals use masked line or word rises (GSAP SplitText).
- **Reduced motion:** fades only, no pins or scrubs, charts fully drawn, numbers shown at their final value.

---

## 3. Global cinematic layer
- **Timecode HUD** (bottom-left, mono): `SC 03 · FEATURE PRESENTATIONS · 00:12:08:14`. It maps to scroll progress, with the whole site as a ~00:24:00:00 runtime.
- **Scene Selection menu:** a `SCENES` button top-right opens a full-screen, DVD-style index (numbered scenes and titles). Keyboard accessible; Esc closes it.
- **Film-strip progress:** a thin vertical strip with sprocket holes on the right edge that fills with vermilion as you scroll.
- **Custom cursor** (only on `pointer: fine` devices): viewfinder corner brackets that expand into labels (`VIEW CASE`, `VIEW PROOF`, `BOOK`).
- **Smooth scroll:** Lenis, synced to GSAP ScrollTrigger.
- **No sound.**

---

## 4. The journey, scene by scene

### Pre-roll: Countdown Leader
A film leader (3–2–1 with a sweeping circle) in ink on paper, max 2.2s. It runs only on the first visit (`sessionStorage`), can be skipped with any click or key, and is skipped entirely under reduced motion.

### Scene 00: Opening Titles (Hero)
- The letterbox rules slide in. A mono line types: `AINA NOOR PRESENTS`.
- Then the title in huge Gambetta with a word-rise: *"I turn ad spend into **real buyers**."* The key words are in vermilion italic.
- **Billing block** (mono, small, like the credits on a film poster): `SENIOR DIGITAL MARKETER · META ADS · SOCIAL MEDIA · CREATIVE STRATEGY · MULTAN, PAKISTAN · WORKING WORLDWIDE · AVAILABLE NOW`
- **Proof ticker** under the title (small mono, verified numbers only): `2,100+ BUYER CONVERSATIONS · RS 5.06 BEST COST PER CHAT · 60K ORGANIC VIEWS`
- **CTAs:** `Book a call` is primary (vermilion). Next to it: `WhatsApp me` and `See the work ↓`. Until a booking link exists, "Book a call" opens WhatsApp with a prefilled message.
- Scroll cue: `SCROLL TO ROLL FILM`.

### Scene 01: The Origin (About)
- Opening line: *"Every campaign starts with a story. Here's mine."*
- **Pinned.** 5 story beats reveal one by one, each moving from blurred to sharp (a "focus pull"):
  1. Self-taught, 5+ years in the field, since 2018.
  2. First-ever client was international: a dental supplier in the Philippines. Cost per lead fell ~87%.
  3. Trained students and junior marketers at C-Tech and Developers Point.
  4. Now leads digital marketing at Developers Point while running ads for brands across Pakistan.
  5. The belief: *"I treat your money like my own."*
- **Portrait:** `photos/aina-noor-portrait.png` (1101×1429 PNG, **transparent background**, wearing her own "Aina Noor" logo hoodie).
  - Use it as a **cut-out on the paper background**: no box, no circle crop. Add a soft ink shadow and a large Gambetta italic "Aina" behind her, partly hidden by her shoulders (a magazine-cover layering effect).
  - **Hero:** place her on the right side of the hero (left on mobile, above the title), entering with a slow 1.2s rise + focus pull.
  - **Origin scene:** show her again, smaller, in a slate duotone.
  - Export AVIF/WebP sizes (480, 800, 1100px wide) and keep the transparency. Alt text: "Aina Noor, digital marketer".
  - **Personal logo:** her brand mark (a black "A" with a yellow orbit ring) is visible on the hoodie. Don't trace or recreate it. If she sends the logo file later, use it in the header and favicon. Until then, the header uses an "AINA NOOR" wordmark in Gambetta.
- Margin "director's notes" (mono): `BASE: MULTAN` · `LANGUAGES: URDU, ENGLISH` · `SINCE: 2018` · `NOW: BSCS STUDENT`.
- **Transition:** a full-screen `CUT TO:` title card.

### Scene 02: The Funnel (Services), the centerpiece
- **Pinned** for ~4 viewport heights. On the left, an SVG funnel in thin ink strokes, with vermilion "lead" particles flowing down as you scroll. On the right, the content for each stage, taken from §3 of the content file:
  1. **Awareness:** social media management, SEO, content & creatives
  2. **Consideration:** Meta Ads, Google Ads, TikTok & LinkedIn Ads
  3. **Conversion:** audience psychology & research, creative testing, WhatsApp-first funnels
  4. **Retention:** email/automation, analytics & reporting
- Each stage shows: the outcome line, skills, tools, and a `PROOF →` link to the matching case study.
- **Mobile:** stacked stages, with the funnel narrowing at each one. No pin.

### Scene 03: Feature Presentations (Case Studies)
**Order of the film strip:**
1. **Zyphor Group** (flagship)
2. **Kashan Bangles**
3. **Aqua Dental Supplier**
4. **Laatu Lifestyles**
5. **Developers Point** + **C-Tech** (education)

- **Desktop:** a pinned horizontal film strip with sprocket edges. **Mobile:** vertical stacked posters.
- Each case is a **2:3 poster card** showing:
  - a film-style title, e.g. *"Ramadan Rush"* for Zyphor or *"The Test"* for Kashan
  - client, genre tag (`JEWELLERY · META ADS → WHATSAPP`)
  - a logline
  - the headline KPI in vermilion (`877 CHATS @ RS 5.06`)
  - a `VERIFIED` or `AS REPORTED` tag
- Clicking a poster opens `/work/[slug]/` with a View Transition (a fade where unsupported).
- **Case page template:**
  1. **Title Card:** poster hero, client, role, dates, channels
  2. **Act I · The Brief:** the problem and the baseline
  3. **Act II · The Strategy:** the insight and the plan (a simple channel diagram)
  4. **Act III · The Execution:** what was done, the tests run
  5. **Box Office · Results:** big count-up stats + SVG charts (§5) + a `VIEW PROOF` gallery (§6)
  6. **Up Next:** the next poster
- **Case-specific instructions:**
  - **Zyphor Group:** one page with three chapters.
    - Gems: the 506-chat line chart, plus a bar for "the test": Adv+ Rs 6.58 vs Control Rs 13.40, labelled 51% cheaper.
    - Bangles: the 877-chat line chart with the peak annotation `PEAK · ~290 CHATS · 12 MAR`.
    - Watches: a small note with its verified 13 chats, no chart emphasis.
    - Group totals at the top: 1,554 chats · Rs 9,906 spend · Rs 6.37 average.
    - Gems' "~85% became orders" carries the AS REPORTED tag.
  - **Kashan Bangles:**
    - "THE TEST": two horizontal bars, Rs 11.34 vs Rs 19.84, labelled "43% cheaper with Advantage+".
    - The Tulip daily line chart.
    - The Jelly Adv+ line chart with a PAUSED gap.
    - An organic block: 60,014 views · 87.3% non-followers · Reels 93.6% · +179% views in 30 days.
  - **Aqua Dental:** before → after stat pairs (leads 5 → 60/day; CPL ₱600+ → ₱80), all tagged AS REPORTED. No proof button.
  - **Laatu Lifestyles:** a shorter page with no Act III if the content is thin. Show the 48 chats @ Rs 26.47 and 15,000+ reached. Don't claim purchases.
  - **Education** (Developers Point / C-Tech): qualitative only, plus `[[TBD: numbers]]`, hidden in production.

### "Also on the reel" (end of Scene 03)
A ticker plus cards for the brands with no data, exactly as the content file specifies: **brand, category and scope line only**, with a "Case study on request →" link to WhatsApp. No numbers, no charts, no fake logos.

### Scene 04: Box Office (Aggregate Numbers), the "ink-out"
The background flips to **Ink** with Paper text. 5 giant Gambetta numbers count up when they come into view, each with a mono caption and a VERIFIED dot:
- `2,100+` WhatsApp buyer conversations
- `Rs 5.06` best cost per conversation
- `~290` conversations in a single day
- `60K+` organic views in 90 days
- `5+` years · `10+` brands

### Scene 05: Behind the Scenes (Process & Experience)
- **Process as clapperboard slates** that snap in: 01 Analyse the business → 02 Build the strategy → 03 Create & test → 04 Launch → 05 Measure & scale.
- **Experience as a film reel timeline:** the table from content §6, most recent first.

### Scene 06: The Critics (Testimonials)
Build the component, styled as poster pull quotes with stars and `— NAME, ROLE, BRAND` in mono. **Hide the section in production** until real quotes exist (`SHOW_TESTIMONIALS=false`). Underneath it, an "In association with" strip of typographic wordmarks of the client names, always visible.

### Scene 07: The Equipment (Tools & Certifications)
- **Tools as real film credits:** departments right-aligned in mono, tools left-aligned.
- **Certifications as festival laurels:** an SVG laurel wreath around each certification name, e.g. "Official Selection · Professional Certification in Digital Marketing".

### Scene 08: The Final Scene (Contact)
- Giant Gambetta line: *"Your brand is the next **feature**."*
- **Path 1:** `Book a call`. Use WhatsApp until a Calendly link is added.
- **Path 2:** `Send a brief`, a form with name, email, company, budget range, service and message. It submits to Formspree; the endpoint comes from `NEXT_PUBLIC_FORMSPREE_ID`, and when that's empty the form falls back to `mailto:`. Keep UTM parameters as hidden fields.
  - Success state: *"That's a wrap. I'll reply within 24 hours."*
- Direct links: email `itsainanoor@gmail.com` and WhatsApp `https://wa.me/923241895009`.

### End Credits
- Rolling credits: `DIRECTED BY AINA NOOR` · `STRATEGY BY AINA NOOR` · `MEDIA BUYING BY AINA NOOR` · `CREATIVES BY AINA NOOR`.
- Then contact details, © 2026, and *"No templates were harmed in the making of this website."*
- `THE END` → a `↺ REPLAY` button that rewinds to the top while the timecode spins backwards.

---

## 5. Charts (rebuild every Meta chart beautifully, with honest data)
- Hand-built, reusable `<LineChart>`, `<CompareBars>` and `<StatTriplet>` components in SVG. **No heavy chart library.**
- **Line chart style:**
  - Ink line, 1.5px; Graphite gridlines at 0.5px; IBM Plex Mono axis labels
  - a soft slate area fill at 8% opacity
  - the peak point gets a vermilion dot and a mono annotation
- `null` values are drawn as a **gap**, with a dashed bridge labelled `PAUSED`. Never draw them as zero.
- **Animation:** the line draws itself left to right when it scrolls into view (stroke-dashoffset), like film running through a projector. Stats count up in sync.
- **Caption under every chart:** "Source: Meta Ads Manager. Daily values approximated from the platform chart; totals exact."
- **Data:** use the JSON blocks in `portfolio-content.md` exactly. Put them in `src/content/charts.ts`.
- **Accessibility:** every chart has an accessible `<title>`/`<desc>` and a visually hidden data table.

## 6. Proof gallery ("VIEW PROOF")
- Copy `assets/proof/*.png` to `public/proof/`. The ad account IDs are already blurred, so don't alter the images any further.
- On each case page, a `VIEW PROOF` button opens an accessible lightbox. It needs: a focus trap, Esc to close, arrow keys to move between screenshots, and pinch/zoom on mobile.
- Show each screenshot at its natural aspect ratio, with a caption from the manifest in `portfolio-content.md` ("What it proves").
- Also show 2–3 hero proofs **inline**, tilted slightly like photos pinned to a storyboard:
  - Zyphor Bangles chart
  - Kashan campaigns table
  - Kashan 90-day dashboard
- Use `loading="lazy"` and explicit width/height to avoid layout shift.

---

## 7. Tech stack (static, deployable to GitHub Pages)
- **Next.js** (latest stable, App Router) + **TypeScript** (strict) + **Tailwind CSS**, with the tokens as CSS variables.
- **Static export:** `next.config` with `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, and `basePath`/`assetPrefix` set from `process.env.NEXT_PUBLIC_BASE_PATH` (in CI this will be `/aina-noor-portfolio`).
  - Every internal link and asset path must respect the basePath.
  - No server actions, API routes or runtime OG generation. Use static OG images (pre-rendered PNGs, 1200×630, in the editorial style).
- **Animation:** GSAP + ScrollTrigger + SplitText (all free) and Lenis. Wrap GSAP in hooks that clean up on unmount.
- **Content:** typed data files in `src/content/`: `site.ts`, `services.ts`, `caseStudies.ts`, `charts.ts`, `metrics.ts`, `brands.ts`, `experience.ts`, `tools.ts`, `testimonials.ts`.
- **SEO:**
  - per-page metadata, `sitemap.xml`, `robots.txt`
  - JSON-LD: `Person` + `ProfessionalService` on home; `CreativeWork` on case pages
- **Analytics:** leave a GA4 hook ready but **disabled** until `NEXT_PUBLIC_GA_ID` is set. Planned events: `cta_click`, `scene_view`, `case_study_open`, `proof_open`, `form_submit`, `whatsapp_click`.
- **Performance budget:** Lighthouse ≥ 90 on mobile in all categories · LCP < 2.0s · CLS < 0.05 · initial JS < ~170KB gzipped.

## 8. Responsive
Mobile is a different cut, not a shrunk one:
- Replace pins and horizontal scroll with vertical sequences.
- Keep the grain and letterbox rules.
- The timecode HUD becomes a slim top bar.
- Charts stay readable at 360px (fewer ticks, labels rotate to none).

Test at 360, 390, 768, 1024, 1440 and 1920px.

## 9. Accessibility (non-negotiable)
- Semantic landmarks, one `h1`, a heading per scene, a skip link, and visible vermilion focus rings.
- Full keyboard support for the menu, lightbox, sliders and form.
- Use `aria-live` for form status.
- All content stays readable without JavaScript, and the reduced-motion version is complete.

## 10. Do NOT
- ❌ invent numbers, quotes, logos or certificates (including for "Also on the reel" brands)
- ❌ edit or "enhance" proof screenshots
- ❌ commit `assets/reference-private/`
- ❌ "Hi, I'm Aina 👋" heroes, emoji, rocket/megaphone illustrations, skill percentage bars, three-icon service cards
- ❌ banned fonts and colors (§2)

## 11. Content handling
- Parse `portfolio-content.md` into the typed data files (§7).
- Keep a `TODO-CONTENT.md` listing every `[[TBD]]`, every placeholder asset, and every section hidden in production.

---

## 12. Step-by-step execution plan

### Phase 1: Setup
1. Create the Next.js + TypeScript + Tailwind project in the current folder.
2. `git init`. Create a `.gitignore` covering node_modules, .next, out, `.env*`, and **`assets/reference-private/`**.
3. Install `gsap`, `lenis` and the fonts. Set up the tokens, the global layout, the grain overlay and the Lenis + GSAP provider.
4. Copy the proof screenshots and the photo into `public/`. Build the content data files.

### Phase 2: Global cinematic layer + Pre-roll + Hero

### Phase 3: Scenes 01–02 (Origin, Funnel), including the mobile cuts

### Phase 4: Scene 03
1. The poster strip.
2. The case page template.
3. The chart components.
4. The proof lightbox.
5. All five case pages.
6. "Also on the reel".

### Phase 5: Scenes 04–08 + End Credits

### Phase 6: Polish
- Run `npm run build` and make sure the static export in `/out` has no errors.
- Fix all TypeScript and ESLint errors.
- Do a reduced-motion pass, a mobile pass and a Lighthouse pass.
- Check the totals: every number on the site must match `portfolio-content.md`.

### Phase 7: Publish to GitHub and deploy a live preview
Aina has asked for this; she knows the repo and its screenshots will be public.

1. **Check GitHub access:** run `gh auth status`. If you're not logged in, stop and ask Aina to run `gh auth login`.
2. **Check that nothing private is staged:** run `git status` and make sure `assets/reference-private/` is NOT tracked (`git check-ignore -v assets/reference-private/aina-noor-cv.png` must match).
3. **Add the deploy workflow** in `.github/workflows/deploy.yml`:
   - Trigger on push to `main` and on `workflow_dispatch`.
   - Permissions: `contents: read`, `pages: write`, `id-token: write`.
   - Job `build`: checkout → setup-node (LTS, npm cache) → `npm ci` → `npm run build` with env `NEXT_PUBLIC_BASE_PATH=/aina-noor-portfolio` → `touch out/.nojekyll` → `actions/upload-pages-artifact` (path `out`).
   - Job `deploy`: needs `build`; environment `github-pages`; `actions/deploy-pages`.
4. **Commit:** `git add -A && git commit -m "Cinematic portfolio: initial build"`, then make sure the branch is `main`.
5. **Create the public repo and push:** `gh repo create aina-noor-portfolio --public --source=. --remote=origin --push --description "Aina Noor | Digital Marketer: cinematic portfolio"`
6. **Enable GitHub Pages with Actions as the source:** `gh api -X POST repos/{owner}/aina-noor-portfolio/pages -f build_type=workflow`. If it already exists, use `-X PUT` with the same field.
7. **Watch the deploy:** `gh run watch`. If it fails, read the logs (`gh run view --log-failed`), fix the problem, commit, push and repeat until it's green.
8. **Verify the live site:** fetch `https://{owner}.github.io/aina-noor-portfolio/` and confirm that the home page, one case page, the fonts, the proof images and the CSS all load. These are the paths a wrong basePath would break.
9. **Report to Aina:**
   - the live URL
   - the repo URL
   - the Lighthouse scores
   - the full `TODO-CONTENT.md` list, i.e. what she still needs to send: reviews, certificates, links, the logo file, the CV PDF and the Aqua Dental screenshots

### Phase 8: Handover
Write a short `README.md` covering:
- how to edit content in `src/content/`
- how to add a new case study and its proof screenshots
- how to add the Formspree ID, the GA ID and a Calendly link
- how to redeploy (just push to `main`)

## 13. Definition of done
- [ ] All scenes are built for desktop and mobile; the reduced-motion version works end to end
- [ ] Every number matches `portfolio-content.md`; each one is labelled VERIFIED or AS REPORTED; no invented data
- [ ] Charts are drawn from the JSON, with exact totals, PAUSED gaps and peak annotations
- [ ] The proof lightbox works with all 14 screenshots
- [ ] `assets/reference-private/` is not in the repo
- [ ] The static build passes; the GitHub Actions deploy is green; the live URL is verified
- [ ] Lighthouse ≥ 90 on mobile; zero console errors
- [ ] `TODO-CONTENT.md` and `README.md` are delivered
