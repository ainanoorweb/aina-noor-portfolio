// Case studies. All numbers come from portfolio-content.md and the screenshots in public/proof.
import type { ChartId } from "./charts";
import type { Tag } from "./types";

export type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  tag?: Tag;
};

export type Block =
  | { kind: "stats"; items: Stat[] }
  | { kind: "line"; chart: ChartId; title: string; peakLabel: string; totalLabel: string; footnote?: string }
  | {
      kind: "bars";
      title: string;
      verdict: string;
      unitPrefix: string;
      bars: { label: string; value: number; winner?: boolean }[];
      tag: Tag;
      footnote?: string;
    }
  | { kind: "big"; items: { display: string; caption: string }[]; tag: Tag }
  | { kind: "beforeAfter"; pairs: { label: string; before: string; after: string; change: string }[]; tag: Tag }
  | { kind: "note"; title?: string; text: string; tag?: Tag }
  | { kind: "table"; caption: string; columns: string[]; rows: string[][]; tag: Tag }
  | { kind: "storyboard"; proofIds: string[] }
  | { kind: "tbd"; text: string };

export type Chapter = { id: string; kicker: string; title: string; subtitle?: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  format: "Feature" | "Short film";
  filmTitle: string;
  client: string;
  genre: string;
  logline: string;
  kpi: { text: string; tag?: Tag };
  role: string;
  dates: string;
  location: string;
  channels: string[];
  description: string;
  brief: { problem: string[]; baseline?: string[] };
  strategy: { insight: string; plan: string[]; diagram: string[] };
  execution?: { done: string[]; tests?: string[] };
  results: { lede?: string; totals?: Stat[]; chapters: Chapter[] };
  proofIds: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "zyphor-group",
    format: "Feature",
    filmTitle: "Ramadan Rush",
    client: "Zyphor Group",
    genre: "Jewellery · Meta Ads → WhatsApp",
    logline: "One group, three brands, one channel: seasonal demand turned into 1,554 WhatsApp buyer conversations.",
    kpi: { text: "877 chats @ Rs 5.06", tag: "verified" },
    role: "Freelance Digital Marketer · Media Buyer",
    dates: "Feb – May 2026",
    location: "Pakistan",
    channels: ["Meta Ads", "Click-to-WhatsApp", "Advantage+", "Instagram", "Facebook"],
    description:
      "Zyphor Group case study: 1,554 WhatsApp buyer conversations from Rs 9,906 of Meta Ads spend, with a best cost of Rs 5.06 per conversation.",
    brief: {
      problem: [
        "Zyphor is a family of brands: Bangles, Watches, Packages and Gems. Each needed buyers in the same short windows: Ramadan, Eid, and a new Tulip Bracelet launch.",
        "In this category, people want to ask before they buy. The job wasn't clicks or likes. It was real conversations with buyers, on budgets as small as Rs 1,000 a day.",
      ],
    },
    strategy: {
      insight: "Send every ad straight into a WhatsApp chat, time it to the peak shopping days, and let the data pick the winning setup.",
      plan: [
        "Click-to-message campaigns on Facebook and Instagram, so every ad ends in a WhatsApp chat.",
        "Seasonal creative: a Ramadan push around the “Viral Kashmiri” bangles, an Eid Jewellery Sale, then the Tulip Bracelet launch.",
        "A head-to-head test: a manual “Control” campaign against Advantage+, then scale whichever wins.",
        "A separate wholesale buyer campaign, with an 18–44 audience across the retail campaigns.",
      ],
      diagram: ["Meta Ads", "Click-to-message", "WhatsApp chat", "Order"],
    },
    execution: {
      done: [
        "Built the Ramadan 2026 “Viral Kashmiri” campaign in English on a Rs 1,000/day budget, timed to the peak shopping days.",
        "Adjusted it through the run: four optimisation edits are visible in Ads Manager.",
        "Ran the Eid Jewelry Sale for Zyphor Gems, then the Tulip Bracelet sales push.",
        "Added a wholesale buyer campaign alongside retail.",
      ],
      tests: ["Advantage+ vs manual Control on the same product (Tulip Bracelet). Advantage+ won and was scaled."],
    },
    results: {
      lede: "Group totals from Ads Manager, Gems and Bangles combined.",
      totals: [
        { value: 1554, label: "WhatsApp conversations", tag: "verified" },
        { value: 9906, prefix: "Rs ", label: "Total spend", tag: "verified" },
        { value: 6.37, decimals: 2, prefix: "Rs ", label: "Average per conversation", tag: "verified" },
      ],
      chapters: [
        {
          id: "gems",
          kicker: "Chapter A · Zyphor Gems",
          title: "Eid Sale & the Tulip Bracelet",
          subtitle: "Mar – May 2026",
          blocks: [
            {
              kind: "stats",
              items: [
                { value: 677, label: "Conversations", tag: "verified" },
                { value: 8.08, decimals: 2, prefix: "Rs ", label: "Average per conversation", tag: "verified" },
                { value: 5473, prefix: "Rs ", label: "Spend", tag: "verified" },
              ],
            },
            {
              kind: "bars",
              title: "The test · cost per conversation",
              verdict: "51% cheaper with Advantage+",
              unitPrefix: "Rs ",
              bars: [
                { label: "Advantage+", value: 6.58, winner: true },
                { label: "Manual control", value: 13.4 },
              ],
              tag: "verified",
            },
            {
              kind: "line",
              chart: "zyphorGemsTulipAdvPlus",
              title: "Tulip Bracelet · Advantage+ · daily WhatsApp conversations",
              peakLabel: "PEAK · ~120 CHATS · 26–27 APR",
              totalLabel: "506 conversations at Rs 6.58",
            },
            {
              kind: "table",
              caption: "Zyphor Gems campaigns, from Ads Manager",
              columns: ["Campaign", "Conversations", "Cost each", "Spend"],
              rows: [
                ["Tulip Bracelet · Sales · Adv+ · WA", "506", "Rs 6.58", "Rs 3,329.12"],
                ["Tulip Bracelet · Wholesale · Sales", "107", "Rs 12.83", "Rs 1,372.62"],
                ["Tulip Bracelet · Sales · Control · WA", "47", "Rs 13.40", "Rs 629.88"],
                ["Eid Jewelry Sale (ad set 1)", "16", "Rs 7.59", "Rs 121.40"],
                ["Eid Jewelry Sale (ad set 2)", "1", "Rs 19.51", "Rs 19.51"],
              ],
              tag: "verified",
            },
            {
              kind: "note",
              title: "From chats to orders",
              text: "About 85% of these conversations became confirmed orders: roughly 575 orders, at about Rs 9.50 of ad spend per order.",
              tag: "reported",
            },
          ],
        },
        {
          id: "bangles",
          kicker: "Chapter B · Zyphor Bangles",
          title: "Ramadan 2026 · Viral Kashmiri",
          subtitle: "2–13 March 2026 · Rs 1,000/day budget",
          blocks: [
            {
              kind: "stats",
              items: [
                { value: 877, label: "Conversations", tag: "verified" },
                { value: 5.06, decimals: 2, prefix: "Rs ", label: "Per conversation", tag: "verified" },
                { value: 4434, prefix: "Rs ", label: "Spend", tag: "verified" },
              ],
            },
            {
              kind: "line",
              chart: "zyphorBanglesRamadan",
              title: "Ramadan 2026 campaign · daily WhatsApp conversations",
              peakLabel: "PEAK · ~290 CHATS · 12 MAR",
              totalLabel: "877 conversations total",
            },
            {
              kind: "stats",
              items: [
                { value: 16903, label: "People reached", tag: "verified" },
                { value: 20202, label: "Impressions", tag: "verified" },
                { value: 5.2, decimals: 1, suffix: "%", label: "Of everyone reached started a chat", tag: "verified" },
              ],
            },
            { kind: "storyboard", proofIds: ["zyphor-bangles-ramadan-performance-chart"] },
          ],
        },
        {
          id: "watches",
          kicker: "Chapter C · Zyphor Watches",
          title: "Ramadan Sale",
          subtitle: "Late Feb 2026",
          blocks: [
            {
              kind: "note",
              text: "A small engagement-to-WhatsApp campaign: 13 conversations at Rs 10.69 each (Rs 139 spent, 511 people reached).",
              tag: "verified",
            },
          ],
        },
      ],
    },
    proofIds: [
      "zyphor-bangles-campaigns",
      "zyphor-bangles-ramadan-performance-chart",
      "zyphor-gems-campaigns",
      "zyphor-gems-performance-chart",
      "zyphor-watches-campaigns",
      "zyphor-watches-performance-chart",
    ],
  },
  {
    slug: "kashan-bangles",
    format: "Feature",
    filmTitle: "The Test",
    client: "Kashan Bangles",
    genre: "Bangles · Meta Ads + Organic Reels",
    logline: "Same product, same budget level, two setups. One got buyers talking for 43% less. Then Reels took the brand to 60,014 views.",
    kpi: { text: "Rs 11.34 vs Rs 19.84 per chat", tag: "verified" },
    role: "Freelance Digital Marketer",
    dates: "May – Dec 2026",
    location: "Pakistan",
    channels: ["Meta Ads", "WhatsApp", "Instagram DM", "Instagram Reels", "Facebook"],
    description:
      "Kashan Bangles case study: 554 buyer conversations from Rs 7,819, an Advantage+ test that was 43% cheaper per chat, and 60,014 organic views in 90 days.",
    brief: {
      problem: [
        "Kashan Bangles sells bangles and bracelets. It needed two things: buyer conversations from paid ads, and organic reach beyond the people who already followed the page.",
      ],
    },
    strategy: {
      insight: "Don't guess which setup is cheaper. Run both on the same product and let the cost per chat decide.",
      plan: [
        "Jelly Bangles: the same product run with Advantage+ placements and as a WhatsApp-only version, side by side.",
        "Tulip Bracelet: a tighter audience of women aged 24–44, sending people to WhatsApp or Instagram DM.",
        "Organic: a Reels-first content plan on Instagram and Facebook, built to reach non-followers.",
      ],
      diagram: ["Meta Ads + Reels", "WhatsApp / Insta DM", "Buyer chat"],
    },
    execution: {
      done: [
        "Ran three click-to-message campaigns across May and June 2026 (about 41,700 impressions).",
        "Paused and restarted the Jelly Bangles Advantage+ campaign mid-run, as shown by the gap in its chart.",
        "Published Reels-led content on Instagram and Facebook through the autumn.",
      ],
      tests: ["Jelly Bangles · Advantage+ placements vs WhatsApp-only, same product and budget level."],
    },
    results: {
      lede: "Paid results from Ads Manager; organic results from the professional dashboard and Meta Business Suite.",
      totals: [
        { value: 554, label: "Buyer conversations", tag: "verified" },
        { value: 7819, prefix: "Rs ", label: "Spend, 3 campaigns", tag: "verified" },
        { value: 41700, prefix: "~", label: "Impressions", tag: "verified" },
      ],
      chapters: [
        {
          id: "the-test",
          kicker: "Chapter A · Jelly Bangles",
          title: "The Test",
          subtitle: "May 2026",
          blocks: [
            {
              kind: "bars",
              title: "The test · cost per conversation",
              verdict: "43% cheaper with Advantage+",
              unitPrefix: "Rs ",
              bars: [
                { label: "Advantage+ placements", value: 11.34, winner: true },
                { label: "WhatsApp only", value: 19.84 },
              ],
              tag: "verified",
              footnote:
                "The WhatsApp-only overview card shows 152 at Rs 20.23; the campaigns table shows 155 at Rs 19.84 after Meta's attribution refresh. Table figures used.",
            },
            {
              kind: "line",
              chart: "kashanJellyAdvPlus",
              title: "Jelly Bangles · Advantage+ · daily conversations",
              peakLabel: "PEAK · ~79 CHATS · 21 MAY",
              totalLabel: "189 conversations at Rs 11.34",
            },
          ],
        },
        {
          id: "tulip",
          kicker: "Chapter B · Tulip Bracelet",
          title: "Women, 24–44",
          subtitle: "22–25 June 2026",
          blocks: [
            {
              kind: "stats",
              items: [
                { value: 210, label: "Conversations", tag: "verified" },
                { value: 12.38, decimals: 2, prefix: "Rs ", label: "Per conversation", tag: "verified" },
                { value: 11676, label: "People reached", tag: "verified" },
              ],
            },
            {
              kind: "line",
              chart: "kashanTulipWomen",
              title: "Tulip Bracelet · Women 24–44 · daily conversations",
              peakLabel: "PEAK · ~86 CHATS · 24 JUN",
              totalLabel: "209 on the chart card",
              footnote: "The chart's overview card shows 209 at Rs 12.44; the campaigns table shows 210 at Rs 12.38.",
            },
            {
              kind: "table",
              caption: "Kashan Bangles campaigns, from Ads Manager",
              columns: ["Campaign", "Conversations", "Cost each", "Spend", "Reach"],
              rows: [
                ["Tulip Bracelet · WA/Insta · Women 24–44", "210", "Rs 12.38", "Rs 2,600.72", "11,676"],
                ["Jelly Bangles · Adv+ · WA", "189", "Rs 11.34", "Rs 2,143.31", "8,130"],
                ["Jelly Bangles · Adv+ · WA only", "155", "Rs 19.84", "Rs 3,075.32", "13,274"],
              ],
              tag: "verified",
            },
            { kind: "storyboard", proofIds: ["kashan-bangles-campaigns"] },
          ],
        },
        {
          id: "organic",
          kicker: "Chapter C · Organic",
          title: "Reels First",
          subtitle: "Last 90 days, to 19 Dec 2026",
          blocks: [
            {
              kind: "big",
              items: [
                { display: "60,014", caption: "Views in 90 days" },
                { display: "87.3%", caption: "From non-followers" },
                { display: "93.6%", caption: "Of views from Reels" },
                { display: "+179%", caption: "Views, last 30 days" },
              ],
              tag: "verified",
            },
            {
              kind: "note",
              text: "45,082 Instagram views and 14,932 Facebook views, from 26,421 unique viewers. In the last 30 days (20 Nov–19 Dec): 6,016 views (+179%) and 2,213 three-second views (+291%).",
              tag: "verified",
            },
            { kind: "storyboard", proofIds: ["kashan-bangles-organic-90-day-dashboard"] },
            { kind: "tbd", text: "Confirm the organic dashboard is Kashan Bangles' account · orders confirmed from the 554 chats" },
          ],
        },
      ],
    },
    proofIds: [
      "kashan-bangles-campaigns",
      "kashan-bangles-jelly-advplus-chart",
      "kashan-bangles-jelly-wa-only-chart",
      "kashan-bangles-tulip-women-chart",
      "kashan-bangles-organic-90-day-dashboard",
      "kashan-bangles-organic-30-day-views",
    ],
  },
  {
    slug: "aqua-dental-supplier",
    format: "Feature",
    filmTitle: "The First Client",
    client: "Aqua Dental Supplier",
    genre: "Dental supply · Meta Ads · Philippines",
    logline: "Her first-ever client was overseas. Leads went from 5 a day to 60, and cost per lead fell by about 87%.",
    kpi: { text: "Leads 5 → 60 a day", tag: "reported" },
    role: "Social Media Manager & Ads Specialist",
    dates: "2023",
    location: "Philippines · Remote",
    channels: ["Meta Ads", "Facebook", "Instagram", "Meta Pixel"],
    description:
      "Aqua Dental Supplier case study: daily leads from about 5 to 60 and cost per lead from ₱600+ to ₱80 (as reported) after a Meta Ads rebuild.",
    brief: {
      problem: [
        "A dental instruments supplier in the Philippines was paying for ads but getting only about 5 leads a day, and those leads weren't converting.",
      ],
      baseline: ["~5 leads per day", "Cost per lead ₱600+", "Wrong targeting"],
    },
    strategy: {
      insight: "The money wasn't the problem. The ads were reaching the wrong people, and the tracking couldn't tell good leads from bad ones.",
      plan: [
        "Rebuild audience targeting around the people who actually buy dental instruments.",
        "New ad creatives and copy.",
        "Restructure the campaign objective and budget.",
        "Fix Pixel tracking so lead quality could be measured.",
      ],
      diagram: ["Meta Ads", "Lead", "Sale"],
    },
    execution: {
      done: [
        "Rebuilt audience targeting.",
        "Produced new ad creatives and copy.",
        "Restructured the campaign objective and budget.",
        "Fixed Pixel tracking and lead quality.",
      ],
    },
    results: {
      lede: "Client-reported results. No screenshots yet, so these are labelled “as reported”.",
      chapters: [
        {
          id: "results",
          kicker: "Before → After",
          title: "The turnaround",
          blocks: [
            {
              kind: "beforeAfter",
              pairs: [
                { label: "Leads per day", before: "5", after: "60", change: "12×" },
                { label: "Cost per lead", before: "₱600+", after: "₱80", change: "≈ −87%" },
              ],
              tag: "reported",
            },
            { kind: "note", text: "Sales increased alongside the lead volume.", tag: "reported" },
            { kind: "tbd", text: "Exact ROAS · Ads Manager before/after screenshots · 2–4 ad creatives" },
          ],
        },
      ],
    },
    proofIds: [],
  },
  {
    slug: "laatu-lifestyles",
    format: "Short film",
    filmTitle: "The Combo Deal",
    client: "Laatu Lifestyles",
    genre: "Watches · Meta Ads → WhatsApp",
    logline: "One bumper watch offer, one click-to-message ad: about 2% of everyone it reached started a chat.",
    kpi: { text: "48 chats @ Rs 26.47", tag: "verified" },
    role: "Freelance Digital Marketer",
    dates: "Jan 2025 + ongoing",
    location: "Pakistan",
    channels: ["Meta Ads", "Boosted post → WhatsApp", "Sales campaign"],
    description:
      "Laatu Lifestyles short film: a Bumper Combo Deal watch offer that started 48 buyer conversations at Rs 26.47, and a Sales campaign that reached 15,000+ people.",
    brief: {
      problem: [
        "Laatu Lifestyles, a lifestyle and tech accessories brand, had a “Bumper Combo Deal” watch offer to move, and wanted to reach a wider buying audience after it.",
      ],
    },
    strategy: {
      insight: "Start with the offer people already want to ask about, and give them one tap to ask.",
      plan: [
        "Promote the Combo Deal post as a click-to-message ad, straight into WhatsApp.",
        "Follow it with a Sales-objective campaign for a wider buying audience.",
      ],
      diagram: ["Boosted post", "WhatsApp chat"],
    },
    results: {
      chapters: [
        {
          id: "combo",
          kicker: "Reel 1",
          title: "Bumper Combo Deal",
          subtitle: "January 2025",
          blocks: [
            {
              kind: "stats",
              items: [
                { value: 48, label: "Buyer conversations", tag: "verified" },
                { value: 26.47, decimals: 2, prefix: "Rs ", label: "Per conversation", tag: "verified" },
                { value: 2, prefix: "~", suffix: "%", label: "Of everyone reached started a chat", tag: "verified" },
              ],
            },
            { kind: "note", text: "Rs 1,270 spent; about 2,300 people reached.", tag: "verified" },
          ],
        },
        {
          id: "sales",
          kicker: "Reel 2",
          title: "The Sales campaign",
          blocks: [
            {
              kind: "stats",
              items: [
                { value: 15000, suffix: "+", label: "People reached", tag: "verified" },
                { value: 17500, suffix: "+", label: "Impressions", tag: "verified" },
                { value: 5427, prefix: "Rs ", label: "Spend", tag: "verified" },
              ],
            },
            {
              kind: "note",
              text: "Purchases show “—” in Ads Manager because they weren't tracked by the Pixel, so no sales figures are claimed here.",
            },
            { kind: "tbd", text: "How many watches were sold from the 48 chats and the Sales campaign" },
          ],
        },
      ],
    },
    proofIds: ["laatu-lifestyles-campaigns", "laatu-lifestyles-combo-deal-chart"],
  },
  {
    slug: "education",
    format: "Feature",
    filmTitle: "The Classroom",
    client: "Developers Point + C-Tech",
    genre: "Education · Admissions · Training",
    logline: "Filling IT and design courses with students, then training the next generation of marketers.",
    kpi: { text: "Two institutes · 2018 → now" },
    role: "Senior Digital Marketer (Developers Point) · Marketing Specialist & Trainer (C-Tech)",
    dates: "2018 – 2019 · Sep 2025 – Present",
    location: "Multan, Pakistan",
    channels: ["Meta Ads", "Social media", "Training"],
    description:
      "Education work for Developers Point and C-Tech Digital Skills Institute: admissions campaigns for IT and professional courses, and training for students and junior marketers.",
    brief: {
      problem: [
        "IT training institutes live and die by admissions. Both needed a steady flow of enquiries for their courses, and people who could teach the skills themselves.",
      ],
    },
    strategy: {
      insight: "Marketing a skills course works best when the marketer can teach the skill too.",
      plan: [
        "Targeted ad campaigns to drive admissions for IT and professional courses.",
        "Social content across platforms to build visibility and enquiries.",
        "Training students, interns and junior marketers in digital marketing and graphic design.",
      ],
      diagram: ["Ads + social", "Enquiry", "Admission"],
    },
    execution: {
      done: [
        "Developers Point: leads the digital marketing department, runs admissions campaigns, trains interns and junior marketers, and works with the creative and tech teams.",
        "C-Tech: ran paid campaigns for Digital Marketing, Graphic Design and Web Development enrolments, managed social content, and trained students.",
      ],
    },
    results: {
      lede: "Qualitative results for now. Numbers will be added when they're available.",
      chapters: [
        {
          id: "developers-point",
          kicker: "Developers Point Pvt. Ltd.",
          title: "Leading the department",
          subtitle: "Sep 2025 – Present",
          blocks: [
            { kind: "note", text: "Higher ROI, more enrolments and higher client satisfaction across the courses she markets." },
            { kind: "tbd", text: "Developers Point numbers (admissions, cost per enquiry, ROI)" },
          ],
        },
        {
          id: "c-tech",
          kicker: "C-Tech Digital Skills Institute",
          title: "Marketer and trainer",
          subtitle: "2018 – 2019",
          blocks: [
            { kind: "note", text: "Increased student admissions, online visibility and enquiries through paid ad campaigns, while teaching Digital Marketing and Graphic Design." },
            { kind: "tbd", text: "C-Tech numbers (admissions, enquiries)" },
          ],
        },
      ],
    },
    proofIds: [],
  },
];

export function getCase(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function nextCase(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
