"use client";
import { useRef } from "react";
import { useMotion, isDesktop } from "@/lib/motion";

/** Desktop: turns the poster grid into a pinned horizontal film strip that advances with the scroll. */
export default function StripMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useMotion(({ gsap }) => {
    if (!isDesktop()) return;
    const section = marker.current?.closest("section");
    const strip = section?.querySelector<HTMLElement>("[data-strip]");
    const track = strip?.querySelector<HTMLElement>(".strip-track");
    if (!strip || !track) return;
    strip.classList.add("strip-on");
    const distance = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: strip,
        start: "center center",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      strip.classList.remove("strip-on");
      gsap.set(track, { clearProps: "transform" });
    };
  });
  return <span ref={marker} hidden />;
}
