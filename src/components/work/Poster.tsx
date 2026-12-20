import { ViewTransition } from "react";
import type { CaseStudy } from "@/content/caseStudies";
import Tag from "@/components/ui/Tag";
import PosterLink from "./PosterLink";

const tones = {
  ink: "bg-ink text-paper",
  paper: "bg-paper-2 text-ink",
  slate: "bg-slate text-paper",
} as const;
export type PosterTone = keyof typeof tones;

export const posterTone = (slug: string): PosterTone =>
  ({ "zyphor-group": "ink", "kashan-bangles": "paper", "aqua-dental-supplier": "slate", "laatu-lifestyles": "paper", education: "ink" } as Record<string, PosterTone>)[slug] ?? "paper";

/** 2:3 film poster card for a case study. */
export default function Poster({ c, index, className = "", headingLevel = 3 }: { c: CaseStudy; index: number; className?: string; headingLevel?: 2 | 3 | "p" }) {
  const tone = posterTone(c.slug);
  const dark = tone !== "paper";
  const H = headingLevel === "p" ? "p" : headingLevel === 2 ? "h2" : "h3";
  // On slate, paper-dim falls below AA for small mono text, so use a lighter warm grey (5.35:1).
  const dim = tone === "slate" ? "text-[#cdc6ba]" : "text-paper-dim";
  const kpiColor = tone === "slate" ? "text-paper" : "text-vermilion";
  return (
    <PosterLink
      slug={c.slug}
      className={`poster group block shrink-0 ${className}`}
    >
      <ViewTransition name={`poster-${c.slug}`}>
        <article
          className={`relative aspect-[2/3] w-full ${tones[tone]} rounded-[3px] p-[7%] flex flex-col overflow-hidden transition-transform duration-700 group-hover:-translate-y-1.5`}
          style={{ transitionTimingFunction: "cubic-bezier(0.76,0,0.24,1)" }}
        >
          <div className={`flex justify-between mono mono-sm ${dark ? dim : "text-graphite-text"}`}>
            <span>{c.format === "Short film" ? "A short film" : "A feature presentation"}</span>
            <span className="tabular">No. {String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className={`mt-[10%] h-px ${dark ? "bg-white/25" : "bg-rule"}`} />
          <p className={`mono mt-[8%] ${dark ? dim : "text-graphite-text"}`}>{c.client}</p>
          <H className="display italic text-[clamp(2.4rem,4.2vw,4.4rem)] mt-2 leading-[0.9]">{c.filmTitle}</H>
          <p className={`mono mono-sm mt-4 self-start border rounded-full px-2.5 py-1 ${dark ? "border-white/40" : "border-ink/40"}`}>{c.genre}</p>
          <p className={`mt-auto text-[15px] leading-[1.45] ${dark ? "text-paper/85" : "text-ink/85"}`}>{c.logline}</p>
          <div className={`mt-[7%] pt-[6%] border-t ${dark ? "border-white/25" : "border-rule"}`}>
            <p className={`display text-[clamp(1.6rem,2.3vw,2.2rem)] leading-[1.05] tabular ${kpiColor}`}>{c.kpi.text}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <Tag tag={c.kpi.tag} />
              <span className="mono mono-sm opacity-80 group-hover:opacity-100">View case →</span>
            </div>
          </div>
          <p className={`mono text-[9px] tracking-[0.16em] mt-[6%] leading-[1.6] ${dark ? dim : "text-graphite-text"}`}>
            Directed by Aina Noor · {c.channels.slice(0, 3).join(" · ")} · {c.dates}
          </p>
        </article>
      </ViewTransition>
    </PosterLink>
  );
}
