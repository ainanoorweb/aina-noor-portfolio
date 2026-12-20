"use client";
import { useRef } from "react";
import { useMotion, isDesktop } from "@/lib/motion";

/** Desktop: each story beat pulls into focus as it reaches the centre of the frame, then softens as it leaves. */
export default function OriginMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useMotion(({ gsap }) => {
    if (!isDesktop()) return;
    const section = marker.current?.closest("section");
    if (!section) return;
    section.querySelectorAll<HTMLElement>(".origin-beat").forEach((beat) => {
      beat.removeAttribute("data-focus-pull");
      gsap.set(beat, { opacity: 1, filter: "none" });
      const text = beat.querySelector("p");
      gsap.timeline({ scrollTrigger: { trigger: beat, start: "top 85%", end: "bottom 15%", scrub: 0.6 } })
        .fromTo(text, { opacity: 0.12, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.4, ease: "none" })
        .to(text, { opacity: 1, duration: 0.2 })
        .to(text, { opacity: 0.25, filter: "blur(4px)", duration: 0.4, ease: "none" });
    });
  });
  return <span ref={marker} hidden />;
}
