import type { Block } from "@/content/caseStudies";
import { charts } from "@/content/charts";
import LineChart from "@/components/charts/LineChart";
import CompareBars from "@/components/charts/CompareBars";
import StatTriplet from "@/components/charts/StatTriplet";
import Tag from "@/components/ui/Tag";
import Tbd from "@/components/ui/Tbd";
import { IS_PROD } from "@/content/site";
import { StoryboardProof } from "./ProofContext";

export default function Blocks({ blocks, chapterId }: { blocks: Block[]; chapterId: string }) {
  return (
    <div className="grid gap-12">
      {blocks.map((b, i) => {
        const key = `${chapterId}-${i}`;
        switch (b.kind) {
          case "stats":
            return <StatTriplet key={key} items={b.items} />;
          case "line":
            return <div key={key} data-reveal><LineChart id={key} data={charts[b.chart]} title={b.title} peakLabel={b.peakLabel} totalLabel={b.totalLabel} footnote={b.footnote} /></div>;
          case "bars":
            return <div key={key} data-reveal><CompareBars {...b} /></div>;
          case "big":
            return (
              <div key={key}>
                <dl className="grid gap-x-8 gap-y-10 grid-cols-2 lg:grid-cols-4 border-t border-rule pt-6">
                  {b.items.map((it) => (
                    <div key={it.caption} className="flex flex-col gap-2">
                      <dt className="mono mono-sm text-graphite-text order-2">{it.caption}</dt>
                      <dd className="display tabular text-[clamp(2.6rem,6vw,5rem)] order-1">{it.display}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5"><Tag tag={b.tag} /></div>
              </div>
            );
          case "beforeAfter":
            return (
              <div key={key} className="grid gap-6">
                {b.pairs.map((p) => (
                  <div key={p.label} className="grid grid-cols-[1fr_auto_1fr] items-end gap-4 sm:gap-8 border-t border-rule pt-6" data-reveal>
                    <p className="col-span-3 mono text-graphite-text">{p.label}</p>
                    <div>
                      <p className="mono mono-sm text-graphite-text">Before</p>
                      <p className="display tabular text-[clamp(2.6rem,7vw,6rem)] text-graphite-text line-through decoration-1 decoration-graphite/60">{p.before}</p>
                    </div>
                    <p className="display italic text-[clamp(1.6rem,3vw,2.6rem)] text-vermilion pb-3" aria-label={`change: ${p.change}`}>→ {p.change}</p>
                    <div>
                      <p className="mono mono-sm text-graphite-text">After</p>
                      <p className="display tabular text-[clamp(2.6rem,7vw,6rem)]">{p.after}</p>
                    </div>
                  </div>
                ))}
                <div><Tag tag={b.tag} /></div>
              </div>
            );
          case "note":
            return (
              <div key={key} className="border-l-2 border-ink pl-5 sm:pl-6 py-1 measure" data-reveal>
                {b.title ? <p className="mono text-graphite-text mb-2">{b.title}</p> : null}
                <p className="text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.5]">{b.text}</p>
                {b.tag ? <div className="mt-3"><Tag tag={b.tag} /></div> : null}
              </div>
            );
          case "table":
            return (
              <div key={key} className="overflow-x-auto" data-reveal>
                <table className="w-full min-w-[560px] text-left text-[15px] tabular">
                  <caption className="mono mono-sm text-graphite-text text-left mb-3">
                    <span className="flex flex-wrap items-center gap-3">{b.caption} <Tag tag={b.tag} /></span>
                  </caption>
                  <thead>
                    <tr className="border-b border-ink">
                      {b.columns.map((c, ci) => <th key={c} scope="col" className={`mono mono-sm font-normal py-2 pr-4 ${ci ? "text-right" : ""}`}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r[0]} className="border-b border-rule">
                        {r.map((cell, ci) => ci === 0
                          ? <th key={ci} scope="row" className="font-normal py-3 pr-4">{cell}</th>
                          : <td key={ci} className="py-3 pr-4 text-right whitespace-nowrap">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "storyboard":
            return (
              <div key={key} className="grid gap-10 sm:grid-cols-2 max-w-[980px] py-4">
                {b.proofIds.map((id, j) => (
                  <div key={id} className={j % 2 ? "sm:mt-10" : ""}><StoryboardProof id={id} tilt={j % 2 ? 1.4 : -1.6} /></div>
                ))}
              </div>
            );
          case "tbd":
            return IS_PROD ? null : <div key={key}><Tbd>{b.text}</Tbd></div>;
        }
      })}
    </div>
  );
}
