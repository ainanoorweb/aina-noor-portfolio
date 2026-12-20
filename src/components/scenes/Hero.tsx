import { site, bookingHref, whatsappLink } from "@/content/site";
import { heroTicker } from "@/content/metrics";
import Portrait from "@/components/ui/Portrait";
import HeroMotion from "./HeroMotion";
import TrackedLink from "@/components/ui/TrackedLink";

export default function Hero() {
  return (
    <section
      id="opening-titles"
      data-scene="00"
      data-scene-title="OPENING TITLES"
      aria-labelledby="hero-title"
      className="hero relative min-h-[100svh] overflow-hidden px-[4vw] pt-[calc(6vh+64px)] lg:pt-[calc(var(--letterbox-gap)+5vh)] pb-[calc(var(--letterbox-gap)+3rem)]"
      data-manual
    >
      {/* Portrait: right on desktop, left & above the title on mobile */}
      <div className="relative w-[min(64vw,30vh)] max-w-[360px] -ml-[2vw] mb-2 lg:mb-0 lg:max-w-none lg:ml-0 lg:absolute lg:right-[5vw] lg:bottom-[var(--letterbox-gap)] lg:w-[min(38vw,680px)] pointer-events-none">
        <span
          aria-hidden="true"
          data-hero="aina"
          className="display italic absolute left-1/2 -translate-x-1/2 top-[6%] text-[34vw] lg:text-[18vw] leading-none text-rule select-none whitespace-nowrap"
        >
          Aina
        </span>
        <div data-hero="portrait" className="relative" style={{ filter: "drop-shadow(0 28px 36px rgba(22,21,19,0.16))", maskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)" }}>
          <Portrait priority sizes="(min-width: 1024px) 38vw, min(64vw, 30vh)" />
        </div>
      </div>

      <div className="relative z-10 lg:max-w-[62vw]">
        <p className="mono mono-lg text-graphite-text mb-6 lg:mb-8" data-hero="presents">
          <span className="sr-only">Aina Noor presents</span>
          <span aria-hidden="true" data-typed>AINA NOOR PRESENTS</span>
        </p>
        <h1 id="hero-title" className="display text-[clamp(3.3rem,10.4vw,12.5rem)]" data-hero="title">
          I turn ad spend into <em className="text-vermilion">real buyers.</em>
        </h1>

        <p className="mono mono-sm text-graphite-text mt-8 lg:mt-10 max-w-[58ch] leading-[1.9]" data-hero="fade">
          {site.billing.join(" · ")}
        </p>

        <p className="mono mono-sm mt-5 flex flex-wrap gap-x-4 gap-y-1 text-ink" data-hero="fade">
          {heroTicker.map((t, i) => (
            <span key={t} className="flex items-center gap-4">
              {i > 0 && <span aria-hidden="true" className="text-vermilion">·</span>}
              {t}
            </span>
          ))}
          <span className="sr-only">(all verified by Meta platform screenshots)</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3" data-hero="fade">
          <TrackedLink href={bookingHref()} event="cta_click" params={{ cta: "book_call", where: "hero" }} className="btn btn-primary" external data-cursor="BOOK">
            Book a call <span aria-hidden="true">→</span>
          </TrackedLink>
          <TrackedLink
            href={whatsappLink("Hi Aina, I saw your portfolio and I'd like to talk about my brand.")}
            event="whatsapp_click"
            params={{ where: "hero" }}
            className="btn btn-ghost"
            external
            data-cursor="CHAT"
          >
            WhatsApp me
          </TrackedLink>
          <a href="#feature-presentations" className="mono link-u ml-2" data-cursor="VIEW">
            See the work <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <p className="mono mono-sm absolute left-1/2 -translate-x-1/2 bottom-[calc(var(--letterbox-gap)+14px)] text-graphite-text hidden lg:flex items-center gap-3" data-hero="fade" aria-hidden="true">
        <span className="inline-block h-6 w-px bg-graphite animate-pulse" /> Scroll to roll film
      </p>
      <HeroMotion />
    </section>
  );
}
