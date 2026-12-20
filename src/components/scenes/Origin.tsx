import Portrait from "@/components/ui/Portrait";
import SceneHeader from "@/components/ui/SceneHeader";
import OriginMotion from "./OriginMotion";

const beats = [
  { n: "01", text: <>Self-taught. In the field since <strong className="font-semibold">2018</strong>, 5+ years of learning what actually sells.</> },
  { n: "02", text: <>Her first-ever client was international: a dental supplier in the Philippines. Cost per lead fell by <strong className="font-semibold">about 87%</strong>.</> },
  { n: "03", text: <>Trained students and junior marketers at <strong className="font-semibold">C-Tech</strong> and <strong className="font-semibold">Developers Point</strong>.</> },
  { n: "04", text: <>Now leads digital marketing at Developers Point, while running ads for brands across Pakistan.</> },
  { n: "05", text: <span className="display text-[1.5em] leading-[1.05]">The belief: <em className="text-vermilion">“I treat your money like my own.”</em></span> },
];

const notes = ["Base: Multan", "Languages: Urdu, English", "Since: 2018", "Now: BSCS student"];

export default function Origin() {
  return (
    <section
      id="origin"
      data-scene="01"
      data-scene-title="THE ORIGIN"
      aria-labelledby="origin-title"
      className="relative px-[4vw] pt-[18vh] pb-[14vh]"
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id="duotone-slate" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.227 0.949" />
            <feFuncG type="table" tableValues="0.290 0.929" />
            <feFuncB type="table" tableValues="0.361 0.894" />
          </feComponentTransfer>
        </filter>
      </svg>

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SceneHeader
            number="01"
            label="The Origin"
            id="origin-title"
            title={<>Every campaign starts with a story. <em>Here&rsquo;s mine.</em></>}
          />
          <ol className="mt-[10vh] origin-beats" data-origin-beats>
            {beats.map((b) => (
              <li
                key={b.n}
                className="origin-beat grid grid-cols-[3.2rem_1fr] gap-4 py-8 lg:py-0 lg:min-h-[52vh] lg:items-center border-t border-rule"
                data-focus-pull
              >
                <span className="mono text-graphite-text pt-1 lg:pt-0 self-start lg:self-center">{b.n}</span>
                <p className="text-[clamp(1.25rem,2.1vw,1.9rem)] leading-[1.35] measure">{b.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:col-span-5 lg:col-start-8" aria-label="Director's notes">
          <div className="lg:sticky lg:top-[18vh]">
            <div className="relative w-[70%] max-w-[420px] mx-auto lg:w-[80%]">
              <span aria-hidden="true" className="display italic absolute -left-[8%] top-[4%] text-[22vw] lg:text-[11vw] text-slate/15 leading-none">
                Aina
              </span>
              <div className="relative" style={{ filter: "drop-shadow(0 22px 28px rgba(22,21,19,0.14))" }}>
                <Portrait sizes="(min-width: 1024px) 30vw, 70vw" imgClassName="[filter:url(#duotone-slate)]" />
              </div>
            </div>
            <ul className="mono mono-sm mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-rule pt-5 max-w-[420px] mx-auto text-graphite-text">
              {notes.map((n) => (
                <li key={n} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-vermilion shrink-0" aria-hidden="true" />{n}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <OriginMotion />
    </section>
  );
}
