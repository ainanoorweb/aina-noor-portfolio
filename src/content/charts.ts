// Chart data, copied exactly from portfolio-content.md.
// Daily values were read off Meta's charts (approximate); totals match the screenshots exactly.
// `null` = campaign paused: drawn as a gap, never as zero.

export type DailyPoint = { date: string; conversations: number | null };

export const zyphorGemsTulipAdvPlus: DailyPoint[] = [
  { date: "2026-04-25", conversations: 50 }, { date: "2026-04-26", conversations: 120 },
  { date: "2026-04-27", conversations: 120 }, { date: "2026-04-28", conversations: 12 },
  { date: "2026-04-29", conversations: 72 }, { date: "2026-04-30", conversations: null },
  { date: "2026-05-01", conversations: null }, { date: "2026-05-02", conversations: null },
  { date: "2026-05-03", conversations: 73 }, { date: "2026-05-04", conversations: 44 },
  { date: "2026-05-05", conversations: 15 },
];

export const zyphorBanglesRamadan: DailyPoint[] = [
  { date: "2026-03-02", conversations: 98 }, { date: "2026-03-03", conversations: 35 },
  { date: "2026-03-04", conversations: 185 }, { date: "2026-03-05", conversations: null },
  { date: "2026-03-06", conversations: null }, { date: "2026-03-07", conversations: null },
  { date: "2026-03-08", conversations: null }, { date: "2026-03-09", conversations: null },
  { date: "2026-03-10", conversations: 228 }, { date: "2026-03-11", conversations: 32 },
  { date: "2026-03-12", conversations: 290 }, { date: "2026-03-13", conversations: 9 },
];

export const kashanJellyAdvPlus: DailyPoint[] = [
  { date: "2026-05-11", conversations: 1 }, { date: "2026-05-12", conversations: 18 },
  { date: "2026-05-13", conversations: 18 }, { date: "2026-05-14", conversations: 9 },
  { date: "2026-05-15", conversations: 9 }, { date: "2026-05-16", conversations: null },
  { date: "2026-05-17", conversations: null }, { date: "2026-05-18", conversations: null },
  { date: "2026-05-19", conversations: null }, { date: "2026-05-20", conversations: 55 },
  { date: "2026-05-21", conversations: 79 },
];

export const kashanTulipWomen: DailyPoint[] = [
  { date: "2026-06-22", conversations: 30 }, { date: "2026-06-23", conversations: 67 },
  { date: "2026-06-24", conversations: 86 }, { date: "2026-06-25", conversations: 26 },
];

export const charts = {
  zyphorGemsTulipAdvPlus,
  zyphorBanglesRamadan,
  kashanJellyAdvPlus,
  kashanTulipWomen,
} as const;

export type ChartId = keyof typeof charts;

/** Expected totals, as shown in the platform screenshots. Checked at build time. */
export const chartTotals: Record<ChartId, number> = {
  zyphorGemsTulipAdvPlus: 506,
  zyphorBanglesRamadan: 877,
  kashanJellyAdvPlus: 189,
  // The chart's overview card in Ads Manager reads 209; the campaigns table reads 210 (attribution refresh).
  kashanTulipWomen: 209,
};

export function chartTotal(data: DailyPoint[]) {
  return data.reduce((s, d) => s + (d.conversations ?? 0), 0);
}

for (const id of Object.keys(charts) as ChartId[]) {
  const t = chartTotal(charts[id]);
  if (t !== chartTotals[id]) throw new Error(`Chart ${id} total ${t} does not match screenshot total ${chartTotals[id]}`);
}

export const CHART_SOURCE =
  "Source: Meta Ads Manager. Daily values approximated from the platform chart; totals exact.";
