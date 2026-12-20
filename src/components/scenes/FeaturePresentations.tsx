import { caseStudies } from "@/content/caseStudies";
import SceneHeader from "@/components/ui/SceneHeader";
import Poster from "@/components/work/Poster";
import StripMotion from "./StripMotion";
import AlsoOnTheReel from "./AlsoOnTheReel";

export default function FeaturePresentations() {
  return (
    <section
      id="feature-presentations"
      data-scene="03"
      data-scene-title="FEATURE PRESENTATIONS"
      aria-labelledby="features-title"
      className="relative pt-[16vh]"
    >
      <div className="px-[4vw]">
        <SceneHeader
          number="03"
          label="Feature Presentations · Case Studies"
          id="features-title"
          title={<>Now showing: <em>real campaigns,</em> real receipts.</>}
        />
        <p className="measure text-graphite-text mt-6" data-reveal>
          Five productions. Every number is tagged: <strong className="text-ink font-semibold">Verified</strong> means there&rsquo;s a platform screenshot behind it;
          <strong className="text-ink font-semibold"> As reported</strong> means it&rsquo;s the client&rsquo;s figure, with screenshots still to come.
        </p>
      </div>

      <div className="strip mt-[8vh]" data-strip>
        <div className="strip-frame bg-ink py-3 lg:py-4">
          <div className="sprocket-row" aria-hidden="true" />
          <div className="strip-viewport overflow-hidden">
            <ul className="strip-track grid gap-6 px-[4vw] py-6 sm:grid-cols-2 xl:grid-cols-3" aria-label="Case studies">
              {caseStudies.map((c, i) => (
                <li key={c.slug} className="strip-item">
                  <Poster c={c} index={i} />
                </li>
              ))}
              <li className="strip-item strip-end hidden" aria-hidden="true">
                <div className="aspect-[2/3] h-full flex flex-col items-center justify-center text-paper text-center px-6">
                  <p className="display italic text-[clamp(2.4rem,4vw,4rem)]">Fin.</p>
                  <p className="mono mono-sm text-paper-dim mt-4">Coming attractions below ↓</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="sprocket-row" aria-hidden="true" />
        </div>
      </div>
      <StripMotion />
      <AlsoOnTheReel />
    </section>
  );
}
