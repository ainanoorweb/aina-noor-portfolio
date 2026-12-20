// Scene 04 (Box Office) and the hero proof ticker.
// tag: "verified" = backed by a screenshot in public/proof · "reported" = Aina's own figure.
import type { Tag } from "./types";

export type Metric = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  display: string;
  caption: string;
  source: string;
  tag: Tag;
};

export const boxOffice: Metric[] = [
  {
    value: 2100, suffix: "+", display: "2,100+",
    caption: "WhatsApp buyer conversations",
    source: "Zyphor Gems 677 + Zyphor Bangles 902 + Kashan Bangles 554 + Laatu 48 = 2,181",
    tag: "verified",
  },
  {
    value: 5.06, decimals: 2, prefix: "Rs ", display: "Rs 5.06",
    caption: "Best cost per conversation",
    source: "Zyphor Bangles · Ramadan 2026",
    tag: "verified",
  },
  {
    value: 290, prefix: "~", display: "~290",
    caption: "Conversations in a single day",
    source: "Zyphor Bangles · 12 Mar 2026",
    tag: "verified",
  },
  {
    value: 60, suffix: "K+", display: "60K+",
    caption: "Organic views in 90 days",
    source: "Kashan Bangles · 60,014 views",
    tag: "verified",
  },
];

/** Shown as the fifth Box Office line. Not screenshot-backed, so labelled "as reported". */
export const careerLine = {
  years: { value: 5, suffix: "+", display: "5+", caption: "years" },
  brands: { value: 10, suffix: "+", display: "10+", caption: "brands" },
  tag: "reported" as Tag,
  source: "In the field since 2018 · brands named on this site",
};

export const heroTicker = [
  "2,100+ buyer conversations",
  "Rs 5.06 best cost per chat",
  "60K organic views",
];
