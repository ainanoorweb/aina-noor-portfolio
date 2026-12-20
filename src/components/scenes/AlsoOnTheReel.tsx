import { alsoOnTheReel } from "@/content/brands";
import { whatsappLink } from "@/content/site";
import TrackedLink from "@/components/ui/TrackedLink";

function Sprocket() {
  return <span aria-hidden="true" className="inline-block w-2.5 h-3.5 rounded-[2px] border border-graphite mx-6 align-middle" />;
}

export default function AlsoOnTheReel() {
  const names = alsoOnTheReel.map((b) => b.name);
  return (
    <div className="pt-[14vh] pb-[6vh]" aria-labelledby="reel-title">
      <div className="px-[4vw] flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono text-graphite-text mb-4" data-reveal>Coming attractions</p>
          <h3 id="reel-title" className="display text-[clamp(2.2rem,5vw,4.5rem)]" data-split="lines">Also on the <em>reel</em></h3>
        </div>
        <p className="measure text-graphite-text text-[16px] max-w-[40ch]" data-reveal>
          Brands I&rsquo;ve worked with where the full numbers aren&rsquo;t on the site yet. Ask, and I&rsquo;ll walk you through the work.
        </p>
      </div>

      <div className="mt-10 border-y border-rule py-5 overflow-hidden" aria-hidden="true">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <p key={k} className="display italic text-[clamp(1.8rem,3.5vw,3rem)] whitespace-nowrap flex items-center pr-6">
              {names.map((n) => (
                <span key={n} className="flex items-center">{n}<Sprocket /></span>
              ))}
            </p>
          ))}
        </div>
      </div>

      <ul className="px-[4vw] mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {alsoOnTheReel.map((b, i) => (
          <li key={b.name} className="border border-rule rounded-[3px] p-5 flex flex-col min-h-[15rem] bg-paper" data-reveal data-delay={i * 0.06}>
            <p className="mono mono-sm text-graphite-text">Short film · {b.category}</p>
            <h4 className="display text-[1.9rem] mt-3 leading-[1]">{b.name}</h4>
            <p className="text-[15px] text-graphite-text mt-3">{b.scope}</p>
            <TrackedLink
              href={whatsappLink(`Hi Aina, I'd like to see your work for ${b.name}`)}
              event="whatsapp_click"
              params={{ where: "also_on_the_reel", brand: b.name }}
              external
              className="mono mono-sm mt-auto pt-6 text-vermilion-deep link-u self-start"
              data-cursor="ASK"
            >
              Case study on request →
            </TrackedLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
