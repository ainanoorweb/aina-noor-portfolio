import { boxOffice, careerLine } from "@/content/metrics";
import Num from "@/components/ui/Num";
import SceneHeader from "@/components/ui/SceneHeader";

function Dot({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="mono mono-sm inline-flex items-center gap-2 text-paper-dim">
      <span className="w-2 h-2 rounded-full bg-vermilion" aria-hidden="true" /> Verified
    </span>
  ) : (
    <span className="mono mono-sm inline-flex items-center gap-2 text-paper-dim">
      <span className="w-2 h-2 rounded-full border border-paper-dim" aria-hidden="true" /> As reported
    </span>
  );
}

/** The ink-out: lights go down for the big numbers. */
export default function BoxOffice() {
  return (
    <section
      id="box-office"
      data-scene="04"
      data-scene-title="BOX OFFICE"
      aria-labelledby="box-office-title"
      className="relative bg-ink text-paper px-[4vw] pt-[18vh] pb-[16vh]"
    >
      <SceneHeader
        tone="ink"
        number="04"
        label="Box Office"
        id="box-office-title"
        title={<>The numbers, <em>on the record.</em></>}
      />
      <ul className="mt-[10vh]">
        {boxOffice.map((m) => (
          <li key={m.caption} className="grid gap-4 md:grid-cols-12 items-end border-t border-white/15 py-8 md:py-10">
            <p className="display text-[clamp(4.2rem,13vw,13rem)] md:col-span-7 leading-[0.85]">
              <Num value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} className={m.caption.startsWith("Best cost") ? "text-vermilion" : ""} />
            </p>
            <div className="md:col-span-5 md:pb-4 flex flex-col gap-3">
              <p className="mono mono-lg">{m.caption}</p>
              <p className="text-[15px] text-paper-dim">{m.source}</p>
              <Dot verified={m.tag === "verified"} />
            </div>
          </li>
        ))}
        <li className="grid gap-4 md:grid-cols-12 items-end border-y border-white/15 py-8 md:py-10">
          <p className="display text-[clamp(3.4rem,8vw,8rem)] md:col-span-7 leading-[0.9] flex flex-wrap items-baseline gap-x-[0.35em]">
            <span className="whitespace-nowrap"><Num value={careerLine.years.value} suffix={careerLine.years.suffix} /> <span className="italic text-[0.45em] text-paper-dim">years</span></span>
            <span className="whitespace-nowrap"><Num value={careerLine.brands.value} suffix={careerLine.brands.suffix} /> <span className="italic text-[0.45em] text-paper-dim">brands</span></span>
          </p>
          <div className="md:col-span-5 md:pb-4 flex flex-col gap-3">
            <p className="mono mono-lg">In the field &amp; on the slate</p>
            <p className="text-[15px] text-paper-dim">{careerLine.source}</p>
            <Dot verified={false} />
          </div>
        </li>
      </ul>
    </section>
  );
}
