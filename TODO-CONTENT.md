# Content still needed

The site is live and complete without these. Each item says where it goes once you have it.
Add the new material to `portfolio-content.md` (or straight into `src/content/`), push to `main`, and the site redeploys itself.

Nothing on the site was invented. Where a number is missing, the site says less instead of guessing.

## Hidden sections (switch on when the content arrives)

| Section | What's needed | How to switch it on |
|---|---|---|
| **The Critics** (testimonials, scene 06) | 1–3 real client quotes: quote, name, role, brand, permission to publish | Fill `src/content/testimonials.ts`, remove `placeholder: true`, set `SHOW_TESTIMONIALS = true` in `src/content/site.ts` |
| **Download CV** button | Your CV as a PDF, **without** your reference's phone number | Save it as `public/aina-noor-cv.pdf`, set `CV_AVAILABLE = true` in `src/content/site.ts` |
| **Meta certification** credit | Exact certificate name and year | Edit the entry in `src/content/tools.ts` and remove `tbd: true` |

A good first testimonial: Zafar Khawaja, Founder of C-Tech (your CV reference). Ask him for a 1–2 line quote. Do not publish his phone number.

## Links and settings

- [ ] **Booking link** (Calendly or Cal.com). Until then, "Book a call" opens WhatsApp with a ready-made message. Set it as the `NEXT_PUBLIC_BOOKING_URL` repo variable (see README).
- [ ] **Brief form**: create a free Formspree form and set `NEXT_PUBLIC_FORMSPREE_ID`. Until then the form opens the visitor's email app with the brief filled in.
- [ ] **Google Analytics 4** ID (optional): set `NEXT_PUBLIC_GA_ID`. Tracking is off until it's set.
- [ ] **LinkedIn** and **Instagram** URLs: `src/content/site.ts` → `links`. They appear under "Direct lines" as soon as they're filled in.
- [ ] **Logo file** (the "A" with the yellow orbit), SVG or a large PNG with a transparent background. It will go in the header and become the favicon. The current favicon is a placeholder "A" mark (`src/app/icon.svg`).

## Numbers and proof to confirm

**Aqua Dental Supplier (The First Client)**
- [ ] Ads Manager before/after screenshots, so "Leads 5 → 60 a day" and "≈ −87% cost per lead" can move from AS REPORTED to VERIFIED
- [ ] Exact ROAS
- [ ] 2–4 ad creatives

**Zyphor group (Ramadan Rush)**
- [ ] Confirm the years (Mar–May 2026 is assumed)
- [ ] Gems: "~85% of conversations became orders" is shown AS REPORTED. A screenshot of the order sheet would verify it.
- [ ] Bangles: how many orders came from the 877 chats? (Nothing is shown until confirmed.)
- [ ] Watches: the later, larger results. Only the verified 13 chats at Rs 10.69 are shown now.

**Kashan Bangles (The Test)**
- [ ] Confirm the years (May–Jun 2026 ads, Sep–Dec 2026 organic)
- [ ] How many orders came from the 554 chats
- [ ] Confirm the organic dashboard (60,014 views) is Kashan Bangles' own account

**Laatu Lifestyles (The Combo Deal)**
- [ ] How many watches were sold from the 48 chats and the Sales campaign. Purchases show "—" in Ads Manager, so no sales claim is made.

**Education (The Classroom)**
- [ ] Developers Point numbers: admissions, cost per enquiry, ROI
- [ ] C-Tech numbers: admissions, enquiries

**Career totals**
- [ ] Brands served: the site says **10+** (the brands actually named on the site). Your notes also say 15+. Confirm which one to use.
- [ ] Total ad spend managed, total leads or sales, followers grown (optional extra Box Office numbers)

## Also on the reel (Husn-o-Jamal, Looks Up, Bin Khursheed, Imperia, Zyphor Packages)
- [ ] Check the one-line scope for each brand (`src/content/brands.ts`)
- [ ] Real results, if you'd like any of them to become a full case study. Until then they show no numbers, only "Case study on request →".

## Tools
- [ ] Do you also use Canva, CapCut, Premiere, GA4, Meta Pixel or Looker Studio? Only the tools you confirmed are listed now (`src/content/tools.ts`).
