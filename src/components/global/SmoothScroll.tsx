"use client";
import { useEffect } from "react";
import type Lenis from "lenis";
import { loadMotion, prefersReducedMotion } from "@/lib/motion";

let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Scroll to an element id or y position, using Lenis when it is running. */
export function scrollToTarget(target: string | number, opts: { duration?: number } = {}) {
  const el = typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : null;
  if (lenisInstance) {
    lenisInstance.scrollTo(typeof target === "number" ? target : (el ?? 0), { duration: opts.duration ?? 1.4, easing: easeInOutCubic });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else if (el) {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  if (el) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}

/** Lenis smooth scroll, synced to GSAP ScrollTrigger. Loaded after first paint; off under reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let teardown: (() => void) | undefined;
    Promise.all([import("lenis"), loadMotion()]).then(([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
      if (cancelled) return;
      const lenis = new LenisCtor({ lerp: 0.1, anchors: true, autoRaf: false });
      lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      teardown = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisInstance = null;
      };
    });
    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);
  return null;
}
