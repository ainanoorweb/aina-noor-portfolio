import { toolCredits, certifications } from "@/content/tools";
import { IS_PROD } from "@/content/site";
import SceneHeader from "@/components/ui/SceneHeader";

function Laurel({ name, tbd }: { name: string; tbd?: boolean }) {
  const leaves = Array.from({ length: 9 });
  const branch = (side: 1 | -1) => (
    <g transform={side === -1 ? "translate(320 0) scale(-1 1)" : undefined}>
      <path d="M70 230 C 30 190, 22 120, 52 52" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {leaves.map((_, i) => {
        const t = i / (leaves.length - 1);
        const x = 70 - 44 * Math.sin(t * 2.2) - 4 * t;
        const y = 228 - t * 176;
        const rot = -60 + t * 70;
        return <ellipse key={i} cx={x} cy={y} rx="7" ry="15" transform={`rotate(${rot} ${x} ${y})`} fill="currentColor" opacity={0.92} />;
      })}
    </g>
  );
  return (
    <figure className={`relative mx-auto w-full max-w-[300px] text-ink ${tbd ? "opacity-60" : ""}`}>
      <svg viewBox="0 0 320 260" className="w-full h-auto" aria-hidden="true">
        {branch(1)}
        {branch(-1)}
      </svg>
      <figcaption className="absolute inset-x-[22%] top-[18%] bottom-[14%] flex flex-col items-center justify-center text-center">
        <span className="mono text-[9.5px] tracking-[0.16em] text-graphite-text">Official selection</span>
        <span className="display text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.1] mt-2">{name.replace("Professional Certification in ", "")}</span>
        {!tbd && <span className="mono text-[9px] tracking-[0.14em] text-graphite-text mt-2">Professional certification</span>}
      </figcaption>
    </figure>
  );
}

export default function Equipment() {
  const certs = certifications.filter((c) => !(c.tbd && IS_PROD));
  return (
    <section id="equipment" data-scene="07" data-scene-title="THE EQUIPMENT" aria-labelledby="equipment-title" className="px-[4vw] pt-[18vh] pb-[12vh]">
      <SceneHeader number="07" label="The Equipment · Tools & Certifications" id="equipment-title" title={<>The kit <em>behind the camera.</em></>} />
      <dl className="mt-[10vh] max-w-[900px] mx-auto">
        {toolCredits.map((c) => (
          <div key={c.department} className="grid grid-cols-2 gap-6 sm:gap-10 py-3" data-reveal>
            <dt className="mono text-graphite-text text-right pt-1.5">{c.department}</dt>
            <dd className="display text-[clamp(1.3rem,2.3vw,2rem)] leading-[1.25]">
              {c.tools.map((t) => <span key={t} className="block">{t}</span>)}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mono text-center text-graphite-text mt-[14vh] mb-10">Certifications</h3>
      <ul className="flex flex-wrap justify-center gap-10">
        {certs.map((c) => (
          <li key={c.name} className="w-full sm:w-[calc(50%-2.5rem)] lg:w-[calc(25%-2.5rem)]" data-reveal>
            <Laurel name={c.name} tbd={c.tbd} />
          </li>
        ))}
      </ul>
    </section>
  );
}
