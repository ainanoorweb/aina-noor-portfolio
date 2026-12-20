import Link from "next/link";
import { funnelStages } from "@/content/services";
import SceneHeader from "@/components/ui/SceneHeader";
import FunnelMotion from "./FunnelMotion";

// Funnel geometry (viewBox 400 x 640): four bands narrowing down to a spout.
const W = 400;
const bands = [
  { top: 40, bottom: 175, wTop: 380, wBottom: 300 },
  { top: 175, bottom: 310, wTop: 300, wBottom: 220 },
  { top: 310, bottom: 445, wTop: 220, wBottom: 140 },
  { top: 445, bottom: 560, wTop: 140, wBottom: 70 },
];
const trap = (b: (typeof bands)[number]) => {
  const c = W / 2;
  return `M${c - b.wTop / 2},${b.top} L${c + b.wTop / 2},${b.top} L${c + b.wBottom / 2},${b.bottom} L${c - b.wBottom / 2},${b.bottom} Z`;
};

function FunnelSvg() {
  return (
    <svg viewBox="0 0 400 640" className="w-full max-h-[76vh] h-auto" role="img" aria-labelledby="funnel-svg-title" data-funnel>
      <title id="funnel-svg-title">The marketing funnel: Awareness, Consideration, Conversion, Retention</title>
      {bands.map((b, i) => (
        <g key={i} data-band={i}>
          <path d={trap(b)} fill="var(--ink)" opacity="0" className="band-fill" />
          <path d={trap(b)} fill="none" stroke="var(--ink)" strokeWidth="1" />
          <text x={W / 2} y={(b.top + b.bottom) / 2} dy="0.35em" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="0.14em" fill="var(--ink)" className="band-label">
            {String(i + 1).padStart(2, "0")} · {funnelStages[i].stage.toUpperCase()}
          </text>
        </g>
      ))}
      {/* spout */}
      <path d={`M${W / 2 - 35},560 L${W / 2 - 18},620 L${W / 2 + 18},620 L${W / 2 + 35},560`} fill="none" stroke="var(--ink)" strokeWidth="1" />
      <text x={W / 2} y="636" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.14em" fill="var(--graphite-text)">BUYERS</text>
      <g data-particles aria-hidden="true">
        {Array.from({ length: 22 }).map((_, i) => (
          <circle key={i} r={i % 4 === 0 ? 3.2 : 2.2} cx={W / 2} cy={40} fill="var(--vermilion)" opacity="0" />
        ))}
      </g>
    </svg>
  );
}

export default function Funnel() {
  return (
    <section
      id="funnel"
      data-scene="02"
      data-scene-title="THE FUNNEL"
      aria-labelledby="funnel-title"
      className="relative px-[4vw] pt-[16vh] pb-[12vh]"
    >
      <SceneHeader
        number="02"
        label="The Funnel · Services"
        id="funnel-title"
        title={<>Every buyer takes the same journey. <em>I build every stage.</em></>}
      />
      <p className="measure text-graphite-text mt-6" data-reveal>
        From the first scroll to the repeat order: here&rsquo;s what I run at each step, the tools I use, and the proof that it works.
        Signature service: <strong className="text-ink font-semibold">Meta Ads + creative strategy</strong>.
      </p>

      <div className="mt-[10vh] grid lg:grid-cols-12 gap-10">
        <div className="hidden lg:block lg:col-span-5">
          <div className="sticky top-[14vh]">
            <FunnelSvg />
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {funnelStages.map((s, i) => (
            <li key={s.id} className="funnel-stage lg:min-h-[92vh] lg:flex lg:flex-col lg:justify-center py-10 lg:py-0" data-stage={i}>
              {/* Mobile: the funnel narrows at each stage */}
              <div aria-hidden="true" className="lg:hidden mb-6 mx-auto h-10 bg-ink text-paper mono mono-sm flex items-center justify-center"
                style={{ width: `${100 - i * 18}%`, clipPath: "polygon(0 0, 100% 0, 92% 100%, 8% 100%)" }}>
                {s.number} · {s.stage}
              </div>
              <article aria-labelledby={`stage-${s.id}`} className="border-t border-ink pt-6">
                <p className="mono text-graphite-text">Stage {s.number}</p>
                <h3 id={`stage-${s.id}`} className="display text-[clamp(2.6rem,5.5vw,5.2rem)] mt-2">{s.stage}</h3>
                <p className="display italic text-[clamp(1.4rem,2.4vw,2rem)] mt-3 text-slate">{s.outcome}</p>
                <ul className="mt-8 grid gap-4">
                  {s.services.map((sv) => (
                    <li key={sv.name} className="grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-x-6 gap-y-1 border-t border-rule pt-4">
                      <span className="font-semibold">{sv.name}</span>
                      <span className="text-graphite-text">{sv.outcome}</span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-8 grid sm:grid-cols-2 gap-6">
                  <div>
                    <dt className="mono mono-sm text-graphite-text mb-2">Skills</dt>
                    <dd className="text-[16px]">{s.skills.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt className="mono mono-sm text-graphite-text mb-2">Tools</dt>
                    <dd className="text-[16px]">{s.tools.join(" · ")}</dd>
                  </div>
                </dl>
                <Link href={`/work/${s.proof.slug}/`} className="mono inline-flex items-center gap-3 mt-8 group" data-cursor="VIEW CASE">
                  <span className="text-vermilion-deep">Proof →</span>
                  <span className="link-u">{s.proof.label}</span>
                </Link>
              </article>
            </li>
          ))}
        </ol>
      </div>
      <FunnelMotion />
    </section>
  );
}
