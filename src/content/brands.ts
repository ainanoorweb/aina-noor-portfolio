// "Also on the reel": brands with no verified data. NEVER add numbers here.
export type ReelBrand = { name: string; category: string; scope: string };

export const alsoOnTheReel: ReelBrand[] = [
  { name: "Husn-o-Jamal", category: "Hair serum / haircare", scope: "Social media & paid campaigns for a haircare launch" },
  { name: "Looks Up", category: "Serum / skincare", scope: "Social content & Meta ads for a beauty brand" },
  { name: "Bin Khursheed", category: "Men's clothing", scope: "Fashion campaigns & creatives for menswear" },
  { name: "Imperia", category: "Watches, glasses, accessories", scope: "Social & ad creatives for an accessories brand" },
  { name: "Zyphor Packages", category: "Packaging business", scope: "B2B social presence for packaging (part of Zyphor group)" },
];

/** "In association with": typographic wordmarks only (no logo files yet). */
export const clientWordmarks = [
  "Aqua Dental Supplier",
  "C-Tech",
  "Developers Point",
  "Zyphor",
  "Kashan Bangles",
  "Laatu Lifestyles",
  "Husn-o-Jamal",
  "Looks Up",
  "Bin Khursheed",
  "Imperia",
];
