import { site } from "@/content/site";
import ReplayButton from "./ReplayButton";

const credits = [
  ["Directed by", "Aina Noor"],
  ["Strategy by", "Aina Noor"],
  ["Media buying by", "Aina Noor"],
  ["Creatives by", "Aina Noor"],
];

export default function EndCredits() {
  return (
    <footer id="end-credits" data-scene="09" data-scene-title="END CREDITS" aria-labelledby="credits-title" className="bg-ink text-paper px-[4vw] pt-[20vh] pb-[calc(var(--letterbox-gap)+6rem)] text-center">
      <h2 id="credits-title" className="sr-only">End credits</h2>
      <ul className="grid gap-10">
        {credits.map(([role, name]) => (
          <li key={role} data-reveal>
            <p className="mono text-paper-dim">{role}</p>
            <p className="display text-[clamp(2.2rem,5vw,4.4rem)] mt-1">{name}</p>
          </li>
        ))}
      </ul>
      <div className="mt-[16vh] grid gap-2 text-[16px]" data-reveal>
        <a href={`mailto:${site.email}`} className="link-u mx-auto">{site.email}</a>
        <a href={`https://wa.me/${site.whatsappNumber}`} className="link-u mx-auto" target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a>
        <p className="text-paper-dim">{site.city}</p>
      </div>
      <p className="display italic text-[clamp(4rem,14vw,14rem)] mt-[16vh]" data-split="words">The End</p>
      <ReplayButton />
      <p className="mono mono-sm text-paper-dim mt-[10vh]">© 2026 Aina Noor · All rights reserved</p>
      <p className="text-paper-dim italic mt-3 text-[15px]">No templates were harmed in the making of this website.</p>
    </footer>
  );
}
