"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { SplitText as SplitTextType } from "gsap/SplitText";
import { loadMotion, prefersReducedMotion } from "@/lib/motion";
import { formatStat } from "@/lib/format";

/**
 * One controller for all scroll reveals, driven by data attributes so content stays in server components:
 *  data-reveal · data-split="lines|words" · data-focus-pull · data-count · data-chart
 * Under reduced motion it does nothing: everything is already visible at its final value.
 */
export default function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const splits: SplitTextType[] = [];
    let ctx: gsap.Context | null = null;

    const run = ({ gsap, ScrollTrigger, SplitText }: Awaited<ReturnType<typeof loadMotion>>) => {
      ctx = gsap.context(() => {
        const skip = (el: Element) => el.closest("[data-manual]") !== null;

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          if (skip(el)) return;
          gsap.fromTo(el, { opacity: 0, y: 28 }, {
            opacity: 1, y: 0, duration: 1.1, ease: "expo.out",
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          if (skip(el)) return;
          const type = el.dataset.split === "words" ? "words" : "lines";
          const split = SplitText.create(el, { type: `${type}`, mask: type, linesClass: "split-line", autoSplit: false, aria: "none" });
          splits.push(split);
          gsap.set(el, { opacity: 1 });
          gsap.from(type === "words" ? split.words : split.lines, {
            yPercent: 110, duration: 1.1, ease: "expo.out", stagger: type === "words" ? 0.05 : 0.09,
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-focus-pull]").forEach((el) => {
          if (skip(el)) return;
          gsap.fromTo(el, { opacity: 0, filter: "blur(12px)" }, {
            opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          if (skip(el)) return;
          const value = Number(el.dataset.count);
          const decimals = Number(el.dataset.decimals || 0);
          const prefix = el.dataset.prefix || "";
          const suffix = el.dataset.suffix || "";
          const state = { v: 0 };
          el.textContent = formatStat(0, { decimals, prefix, suffix });
          gsap.to(state, {
            v: value, duration: 1.6, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => { el.textContent = formatStat(state.v, { decimals, prefix, suffix }); },
            onComplete: () => { el.textContent = formatStat(value, { decimals, prefix, suffix }); },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-clap]").forEach((el) => {
          const arm = el.querySelector(".clap-arm");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true }, delay: Number(el.dataset.delay || 0) });
          tl.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" });
          if (arm) tl.fromTo(arm, { rotate: -24 }, { rotate: 0, duration: 0.35, ease: "power4.in" }, "-=0.35");
        });

        gsap.utils.toArray<HTMLElement>("[data-chart]").forEach((svg) => {
          const lines = svg.querySelectorAll<SVGPathElement>(".chart-line");
          const areas = svg.querySelectorAll<SVGElement>(".chart-area, .chart-bridge, .chart-peak-label");
          const peak = svg.querySelectorAll<SVGElement>(".chart-peak");
          const bars = svg.querySelectorAll<SVGElement>(".chart-bar");
          const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
          // Segments draw left to right, one after another, like film through a projector.
          lines.forEach((path) => {
            let len = 0;
            try { len = path.getTotalLength(); } catch { len = 0; }
            if (!len) return;
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
            tl.to(path, { strokeDashoffset: 0, duration: Math.max(0.4, len / 500), ease: "none" });
          });
          if (bars.length) tl.from(bars, { scaleX: 0, transformOrigin: "left center", duration: 1.1, ease: "expo.out", stagger: 0.15 }, 0);
          if (areas.length) tl.from(areas, { opacity: 0, duration: 0.8, ease: "power2.out" }, lines.length ? ">-0.3" : 0.3);
          if (peak.length) tl.from(peak, { scale: 0, transformOrigin: "center", duration: 0.5, ease: "expo.out" }, "<");
        });
      });
      ScrollTrigger.refresh();
    };

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let cancelled = false;
    Promise.all([loadMotion(), fontsReady]).then(([m]) => { if (!cancelled) run(m); });

    return () => {
      cancelled = true;
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
