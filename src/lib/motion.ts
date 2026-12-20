"use client";
import { useEffect, type DependencyList } from "react";
import type { gsap as GsapNS } from "gsap";
import type { ScrollTrigger as ScrollTriggerNS } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextNS } from "gsap/SplitText";

export type Motion = { gsap: typeof GsapNS; ScrollTrigger: typeof ScrollTriggerNS; SplitText: typeof SplitTextNS };

let loading: Promise<Motion> | null = null;

/** GSAP + plugins are loaded lazily (kept out of the initial JS bundle) and shared by every motion component. */
export function loadMotion(): Promise<Motion> {
  if (!loading) {
    loading = Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(([g, st, sp]) => {
      g.gsap.registerPlugin(st.ScrollTrigger, sp.SplitText);
      return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText };
    });
  }
  return loading;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isDesktop() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(min-width: 1024px)").matches;
}

/**
 * Runs GSAP code once the motion library has loaded, inside a gsap.context that is reverted on unmount.
 * Skipped under reduced motion unless `always`.
 */
export function useMotion(
  cb: (m: Motion) => void | (() => void),
  deps: DependencyList = [],
  opts: { always?: boolean } = {},
) {
  useEffect(() => {
    if (!opts.always && prefersReducedMotion()) return;
    let cancelled = false;
    let cleanup: void | (() => void);
    let ctx: gsap.Context | undefined;
    loadMotion().then((m) => {
      if (cancelled) return;
      ctx = m.gsap.context(() => {
        cleanup = cb(m);
      });
    });
    return () => {
      cancelled = true;
      if (typeof cleanup === "function") cleanup();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
