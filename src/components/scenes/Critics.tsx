import { SHOW_TESTIMONIALS } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { clientWordmarks } from "@/content/brands";
import SceneHeader from "@/components/ui/SceneHeader";

export function CriticsScene() {
  if (!SHOW_TESTIMONIALS) return null;
  return (
    <section id="critics" data-scene="06" data-scene-title="THE CRITICS" aria-labelledby="critics-title" className="px-[4vw] pt-[16vh] pb-[8vh]">
      <SceneHeader number="06" label="The Critics" id="critics-title" title={<>What the <em>critics</em> say.</>} />
      <ul className="mt-[8vh] grid gap-8 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <li key={i} className="border-t border-ink pt-6" data-reveal>
            <p className="text-vermilion tracking-[0.3em]" aria-label={`${t.stars ?? 5} out of 5 stars`}>{"★".repeat(t.stars ?? 5)}</p>
            <blockquote className="display italic text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.08] mt-4">“{t.quote}”</blockquote>
            <p className="mono mt-5">— {t.name}, {t.role}, {t.brand}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function InAssociationWith() {
  return (
    <div className="px-[4vw] py-[10vh] border-y border-rule" aria-labelledby="association-title">
      <p id="association-title" className="mono text-graphite-text text-center mb-8">In association with</p>
      <ul className="flex flex-wrap justify-center items-baseline gap-x-10 gap-y-5 max-w-[1200px] mx-auto">
        {clientWordmarks.map((n, i) => (
          <li key={n} className={i % 2 ? "font-sans font-semibold uppercase tracking-[0.18em] text-[15px]" : "display italic text-[clamp(1.6rem,2.6vw,2.3rem)]"}>
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
