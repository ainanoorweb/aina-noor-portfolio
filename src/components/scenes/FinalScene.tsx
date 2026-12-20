import { site, bookingHref, whatsappLink, CV_AVAILABLE } from "@/content/site";
import { asset } from "@/lib/paths";
import TrackedLink from "@/components/ui/TrackedLink";
import BriefForm from "./BriefForm";

export default function FinalScene() {
  return (
    <section id="final-scene" data-scene="08" data-scene-title="THE FINAL SCENE" aria-labelledby="final-title" className="px-[4vw] pt-[18vh] pb-[12vh]">
      <p className="mono text-graphite-text flex items-center gap-3 mb-6" data-reveal>
        <span>SC 08</span><span aria-hidden="true" className="h-px w-10 bg-graphite" /><span>The Final Scene · Contact</span>
      </p>
      <h2 id="final-title" className="display text-[clamp(3.4rem,11vw,12rem)]" data-split="lines">
        Your brand is the next <em className="text-vermilion">feature.</em>
      </h2>

      <div className="mt-[10vh] grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 flex flex-col gap-10">
          <div className="border-t border-ink pt-6" data-reveal>
            <p className="mono text-graphite-text">Path 1</p>
            <h3 className="display text-[2.4rem] mt-2">Book a call</h3>
            <p className="text-graphite-text mt-2 text-[16px]">
              A short call about your business, your numbers and what you want them to be.
              {site.bookingUrl ? "" : " For now, booking happens on WhatsApp."}
            </p>
            <TrackedLink href={bookingHref()} external event="cta_click" params={{ cta: "book_call", where: "final" }} className="btn btn-primary mt-6" data-cursor="BOOK">
              Book a call <span aria-hidden="true">→</span>
            </TrackedLink>
          </div>
          <div className="border-t border-rule pt-6" data-reveal>
            <p className="mono text-graphite-text mb-3">Direct lines</p>
            <ul className="grid gap-2 text-[17px]">
              <li>
                <TrackedLink href={`mailto:${site.email}`} event="cta_click" params={{ cta: "email" }} className="link-u" data-cursor="WRITE">{site.email}</TrackedLink>
              </li>
              <li>
                <TrackedLink href={whatsappLink()} external event="whatsapp_click" params={{ where: "final_direct" }} className="link-u" data-cursor="CHAT">
                  WhatsApp {site.phoneDisplay}
                </TrackedLink>
              </li>
              {site.links.linkedin ? (
                <li><TrackedLink href={site.links.linkedin} external event="cta_click" params={{ cta: "linkedin" }} className="link-u">LinkedIn</TrackedLink></li>
              ) : null}
              {site.links.instagram ? (
                <li><TrackedLink href={site.links.instagram} external event="cta_click" params={{ cta: "instagram" }} className="link-u">Instagram</TrackedLink></li>
              ) : null}
              {/* Hidden until public/aina-noor-cv.pdf exists (see TODO-CONTENT.md) */}
              {CV_AVAILABLE ? (
                <li><TrackedLink href={asset("/aina-noor-cv.pdf")} external event="cta_click" params={{ cta: "cv_download" }} className="link-u">Download CV (PDF)</TrackedLink></li>
              ) : null}
              <li className="text-graphite-text text-[15px]">{site.city} · {site.timezone} · remote &amp; international welcome</li>
            </ul>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 border-t border-ink pt-6" data-reveal>
          <p className="mono text-graphite-text">Path 2</p>
          <h3 className="display text-[2.4rem] mt-2">Send a brief</h3>
          <BriefForm />
        </div>
      </div>
    </section>
  );
}
