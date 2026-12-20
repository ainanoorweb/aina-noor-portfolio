import Num from "@/components/ui/Num";
import Tag from "@/components/ui/Tag";
import type { Stat } from "@/content/caseStudies";

export default function StatTriplet({ items, size = "md", tone = "paper" }: { items: Stat[]; size?: "md" | "lg"; tone?: "paper" | "ink" }) {
  return (
    <dl className={`grid gap-y-8 gap-x-6 sm:grid-cols-3 border-t ${tone === "ink" ? "border-white/20" : "border-rule"} pt-6`}>
      {items.map((s) => (
        <div key={s.label} className="flex flex-col gap-3">
          <dt className={`mono mono-sm order-2 ${tone === "ink" ? "text-paper-dim" : "text-graphite-text"}`}>{s.label}</dt>
          <dd className={`display order-1 ${size === "lg" ? "text-[clamp(3rem,7vw,6rem)]" : "text-[clamp(2.4rem,5vw,4rem)]"}`}>
            <Num value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
          </dd>
          {s.tag ? <dd className="order-3"><Tag tag={s.tag} /></dd> : null}
        </div>
      ))}
    </dl>
  );
}
