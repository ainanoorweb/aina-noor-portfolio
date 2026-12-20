import Tag from "@/components/ui/Tag";
import type { Tag as TagType } from "@/content/types";
import { formatNumber } from "@/lib/format";

type Props = {
  title: string;
  verdict: string;
  unitPrefix: string;
  bars: { label: string; value: number; winner?: boolean }[];
  tag: TagType;
  footnote?: string;
};

/** Horizontal comparison bars: lower cost wins. Bar length is proportional to the value (no scaling tricks). */
export default function CompareBars({ title, verdict, unitPrefix, bars, tag, footnote }: Props) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <figure className="bg-paper-2 rounded-[3px] p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <figcaption className="mono">{title}</figcaption>
        <Tag tag={tag} />
      </div>
      <p className="display text-[clamp(1.9rem,4vw,3.2rem)] mb-8">
        <em className="text-vermilion">{verdict.split(" ")[0]}</em> {verdict.split(" ").slice(1).join(" ")}
      </p>
      <div className="grid gap-5" data-chart>
        {bars.map((b) => (
          <div key={b.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-2">
            <span className="mono mono-sm text-graphite-text">{b.label}{b.winner ? " · winner" : ""}</span>
            <span className={`display tabular text-[clamp(1.5rem,3vw,2.2rem)] ${b.winner ? "text-vermilion" : ""}`}>
              {unitPrefix}{formatNumber(b.value, 2)}
            </span>
            <div className="col-span-2 h-3 bg-paper rounded-[1px] overflow-hidden">
              <div
                className={`chart-bar h-full ${b.winner ? "bg-vermilion" : "bg-ink"}`}
                style={{ width: `${(b.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mono mono-sm text-graphite-text mt-6 normal-case tracking-[0.04em]">Source: Meta Ads Manager · cost per messaging conversation.</p>
      {footnote ? <p className="text-[14px] text-graphite-text mt-2">{footnote}</p> : null}
    </figure>
  );
}
