"use client";
import { useEffect, useRef } from "react";
import { loadMotion, prefersReducedMotion, type Motion } from "@/lib/motion";

/**
 * Opening titles.
 * First visit: the hero is painted under the countdown leader (so LCP isn't delayed); as the leader ends,
 * the credit line types, the title rises word by word and the portrait pulls into focus.
 * Repeat visits: the title and portrait are shown at once; secondary lines fade in.
 */
export default function HeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const hero = marker.current?.closest("section");
    if (!hero) return;
    const html = document.documentElement;
    const cleanups: (() => void)[] = [];
    let cancelled = false;
    let motion: Motion | null = null;
    const q = (s: string) => Array.from(hero.querySelectorAll<HTMLElement>(s));

    const full = (m: Motion) => {
      const { gsap, SplitText } = m;
      const title = q("[data-hero='title']")[0];
      const typed = q("[data-typed]")[0];
      const split = SplitText.create(title, { type: "words,lines", mask: "lines", linesClass: "split-line" });
      const chars = SplitText.create(typed, { type: "chars", aria: "none" });
      gsap.set(q("[data-hero]"), { opacity: 1 });
      gsap.set(split.words, { yPercent: 115 });
      gsap.set(chars.chars, { opacity: 0 });
      gsap.set(q("[data-hero='portrait']"), { y: 80, opacity: 0, filter: "blur(16px)" });
      gsap.set(q("[data-hero='aina']"), { opacity: 0, y: 40 });
      gsap.set(q("[data-hero='fade']"), { opacity: 0, y: 18 });
      return () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        // Overlapped so the whole entrance settles in ~1.6s (typing, word-rise and the 1.2s portrait rise run together).
        tl.to(chars.chars, { opacity: 1, duration: 0.01, stagger: 0.03, ease: "none" }, 0)
          .to(q("[data-hero='portrait']"), { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2 }, 0.05)
          .to(split.words, { yPercent: 0, duration: 1, stagger: 0.05 }, 0.25)
          .to(q("[data-hero='aina']"), { opacity: 1, y: 0, duration: 1 }, 0.35)
          .to(q("[data-hero='fade']"), { opacity: 1, y: 0, duration: 0.8, stagger: 0.06 }, 0.6);
        cleanups.push(() => { tl.kill(); split.revert(); chars.revert(); });
      };
    };

    if (html.classList.contains("show-leader")) {
      let play: (() => void) | null = null;
      loadMotion().then((m) => { motion = m; });
      const onEnding = () => { if (motion && !cancelled) play = full(motion); };
      const onDone = () => { if (!cancelled) play?.(); };
      window.addEventListener("leader:ending", onEnding, { once: true });
      window.addEventListener("leader:done", onDone, { once: true });
      cleanups.push(() => { window.removeEventListener("leader:ending", onEnding); window.removeEventListener("leader:done", onDone); });
    } else {
      loadMotion().then(({ gsap }) => {
        if (cancelled) return;
        const els = q("[data-hero='presents'], [data-hero='aina'], [data-hero='fade']");
        gsap.set(els, { opacity: 0, y: 16 });
        html.classList.remove("hero-wait");
        const tw = gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08 });
        cleanups.push(() => tw.kill());
      });
    }
    return () => { cancelled = true; cleanups.forEach((c) => c()); };
  }, []);

  return <span ref={marker} hidden />;
}
