import { experience, process, education } from "@/content/experience";
import SceneHeader from "@/components/ui/SceneHeader";

function Clapper({ n, title, note, i }: { n: string; title: string; note: string; i: number }) {
  return (
    <li className="clap relative" data-clap data-delay={i * 0.08}>
      <div className="clap-arm h-7 rounded-t-[3px] origin-bottom-left" aria-hidden="true"
        style={{ background: "repeating-linear-gradient(-45deg, var(--ink) 0 14px, var(--paper) 14px 28px)", border: "1.5px solid var(--ink)" }} />
      <div className="h-6 border-x-[1.5px] border-ink" aria-hidden="true"
        style={{ background: "repeating-linear-gradient(45deg, var(--ink) 0 14px, var(--paper) 14px 28px)" }} />
      <div className="bg-ink text-paper p-5 pb-6 rounded-b-[3px] min-h-[13rem] flex flex-col">
        <div className="mono mono-sm flex justify-between text-paper-dim border-b border-white/20 pb-2">
          <span>Scene {n}</span><span>Take 1</span>
        </div>
        <h3 className="display text-[1.9rem] leading-[1] mt-4">{title}</h3>
        <p className="text-[15px] text-paper-dim mt-3">{note}</p>
      </div>
    </li>
  );
}

export default function BehindTheScenes() {
  return (
    <section
      id="behind-the-scenes"
      data-scene="05"
      data-scene-title="BEHIND THE SCENES"
      aria-labelledby="bts-title"
      className="relative px-[4vw] pt-[18vh] pb-[12vh]"
    >
      <SceneHeader number="05" label="Behind the Scenes · Process" id="bts-title" title={<>How every production <em>gets made.</em></>} />
      <ol className="mt-[8vh] grid gap-6 sm:grid-cols-2 lg:grid-cols-5" aria-label="Process">
        {process.map((p, i) => (
          <Clapper key={p.number} n={p.number} title={p.title} note={p.note} i={i} />
        ))}
      </ol>

      <div className="mt-[16vh] grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h3 className="display text-[clamp(2.2rem,4.5vw,4rem)]" data-split="lines">The <em>reel</em> so far</h3>
          <p className="mono mono-sm text-graphite-text mt-4" data-reveal>Experience · most recent first · Education: {education}</p>
        </div>
        <ol className="lg:col-span-8 relative" aria-label="Experience">
          <span aria-hidden="true" className="absolute left-[11px] top-2 bottom-2 w-px bg-ink" />
          {experience.map((r) => (
            <li key={r.role + r.dates} className="relative pl-12 pb-10 last:pb-0" data-reveal>
              <span aria-hidden="true" className="absolute left-0 top-1 w-[23px] h-[23px] rounded-full border border-ink bg-paper grid place-items-center">
                <span className="w-[7px] h-[7px] rounded-full bg-ink" />
              </span>
              <p className="mono mono-sm text-graphite-text">{r.dates}</p>
              <h4 className="display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.05] mt-1">{r.role}</h4>
              <p className="font-semibold mt-1 text-[16px]">{r.company}</p>
              <p className="text-graphite-text mt-2 text-[16px] measure">{r.impact}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
