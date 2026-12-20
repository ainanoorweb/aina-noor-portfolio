"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { loadMotion, prefersReducedMotion } from "@/lib/motion";

/** Two thin ink rules that slide in during scene transitions, like a film frame. */
export default function Letterbox() {
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const bars = [top.current, bottom.current];
    if (prefersReducedMotion()) {
      bars.forEach((b) => b && (b.style.transform = "scaleX(1)"));
      return;
    }
    let cancelled = false;
    let ctx: gsap.Context | undefined;
    loadMotion().then(({ gsap, ScrollTrigger }) => {
     if (cancelled) return;
     ctx = gsap.context(() => {
      gsap.set(bars, { scaleX: 0, transformOrigin: "left center" });
      const sweep = () => {
        gsap.timeline({ overwrite: true })
          .set(bars, { transformOrigin: "left center" })
          .to(bars, { scaleX: 1, duration: 0.7, ease: "power4.inOut", stagger: 0.06 })
          .set(bars, { transformOrigin: "right center" }, "+=0.5")
          .to(bars, { scaleX: 0, duration: 0.7, ease: "power4.inOut", stagger: 0.06 });
      };
      const start = () => {
        // Opening: rules slide in and hold over the first scene.
        gsap.to(bars, { scaleX: 1, duration: 1.1, ease: "power4.inOut", stagger: 0.08, delay: 0.2 });
        const first = document.querySelector<HTMLElement>("[data-scene]");
        if (first) {
          ScrollTrigger.create({
            trigger: first,
            start: "bottom 70%",
            onEnter: () => gsap.to(bars, { scaleX: 0, transformOrigin: "right center", duration: 0.7, ease: "power4.inOut" }),
            onLeaveBack: () => gsap.to(bars, { scaleX: 1, transformOrigin: "left center", duration: 0.7, ease: "power4.inOut" }),
          });
        }
        document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el, i) => {
          if (i === 0) return;
          ScrollTrigger.create({ trigger: el, start: "top 55%", onEnter: sweep, onEnterBack: undefined });
        });
      };
      if (document.documentElement.classList.contains("show-leader")) {
        window.addEventListener("leader:done", start, { once: true });
      } else start();
     });
    });
    return () => { cancelled = true; ctx?.revert(); };
  }, [pathname]);

  const bar = "fixed left-[4vw] right-[4vw] h-[2px] bg-ink z-[80] pointer-events-none will-change-transform";
  return (
    <>
      <div ref={top} aria-hidden="true" className={bar} style={{ top: "var(--letterbox-top)", transform: "scaleX(0)" }} />
      <div ref={bottom} aria-hidden="true" className={bar} style={{ bottom: "var(--letterbox-gap)", transform: "scaleX(0)" }} />
    </>
  );
}
