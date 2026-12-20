// Proof screenshots: public/proof/<file>. Account IDs already blurred. Never edit these images.
export type Proof = { id: string; file: string; width: number; height: number; caption: string; usedIn: string };

const p = (id: string, width: number, height: number, usedIn: string, caption: string): Proof => ({
  id, file: `${id}.png`, width, height, usedIn, caption,
});

export const proofs: Record<string, Proof> = Object.fromEntries(
  [
    p("zyphor-gems-campaigns", 3722, 1656, "Zyphor · Chapter A", "5 campaigns, 677 conversations, Adv+ Rs 6.58 vs control Rs 13.40"),
    p("zyphor-gems-performance-chart", 2515, 1230, "Zyphor · Chapter A", "506 conversations at Rs 6.58, daily chart"),
    p("zyphor-bangles-campaigns", 3712, 1664, "Zyphor · Chapter B", "Ramadan 2026: 877 at Rs 5.06, reach 16,903"),
    p("zyphor-bangles-ramadan-performance-chart", 2482, 1040, "Zyphor · Chapter B", "Daily chart, peak ~290 on 12 Mar"),
    p("zyphor-watches-campaigns", 3582, 1410, "Zyphor · Chapter C", "13 conversations at Rs 10.69"),
    p("zyphor-watches-performance-chart", 2495, 1222, "Zyphor · Chapter C", "Daily chart 26 Feb–1 Mar"),
    p("kashan-bangles-campaigns", 3564, 1732, "Kashan Bangles", "3 campaigns, 554 conversations"),
    p("kashan-bangles-jelly-advplus-chart", 2470, 1065, "Kashan · The Test", "189 at Rs 11.34"),
    p("kashan-bangles-jelly-wa-only-chart", 2487, 1107, "Kashan · The Test", "152–155 at ~Rs 20"),
    p("kashan-bangles-tulip-women-chart", 2490, 1107, "Kashan Bangles", "209–210 at Rs 12.4, peak ~86/day"),
    p("kashan-bangles-organic-90-day-dashboard", 3492, 1490, "Kashan · Organic", "60,014 views · 87.3% non-followers · Reels 93.6%"),
    p("kashan-bangles-organic-30-day-views", 2505, 912, "Kashan · Organic", "6,016 views +179% · 3-sec views +291%"),
    p("laatu-lifestyles-campaigns", 3486, 1642, "Laatu Lifestyles", "Combo Deal 48 at Rs 26.47; Sales campaign reach 15,033"),
    p("laatu-lifestyles-combo-deal-chart", 2502, 1250, "Laatu Lifestyles", "48 conversations, Rs 1,270 spent"),
  ].map((x) => [x.id, x]),
);

export const allProofIds = Object.keys(proofs);
