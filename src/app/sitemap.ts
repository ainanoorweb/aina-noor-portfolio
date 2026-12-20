import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/caseStudies";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({ url: `${site.siteUrl}/work/${c.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
