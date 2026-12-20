"use client";
import { useRef } from "react";
import { useMotion, isDesktop } from "@/lib/motion";

// Must match Funnel.tsx geometry
const W = 400;
const halfWidthAt = (y: number) => {
  // linear from 190 at y=40 to 35 at y=560, then spout to 18 at 620
  if (y <= 560) return 190 - ((y - 40) / 520) * 155;
  return 35 - ((y - 560) / 60) * 17;
};

/** Desktop: the funnel stays in frame; the active stage fills, vermilion "lead" particles flow down with the scroll. */
export default function FunnelMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useMotion(({ gsap, ScrollTrigger }) => {
    if (!isDesktop()) return;
    const section = marker.current?.closest("section");
    if (!section) return;
    const svg = section.querySelector<SVGSVGElement>("[data-funnel]");
    const stages = Array.from(section.querySelectorAll<HTMLElement>(".funnel-stage"));
    if (!svg) return;
    const fills = Array.from(svg.querySelectorAll<SVGPathElement>(".band-fill"));
    const labels = Array.from(svg.querySelectorAll<SVGTextElement>(".band-label"));
    const dots = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-particles] circle"));
    const seeds = dots.map((_, i) => ({ phase: (i * 0.618) % 1, lane: ((i * 0.37) % 1) * 2 - 1, speed: 0.8 + ((i * 0.29) % 1) * 0.6 }));

    const setActive = (idx: number) => {
      fills.forEach((f, i) => gsap.to(f, { opacity: i === idx ? 1 : 0, duration: 0.6, ease: "power3.inOut" }));
      labels.forEach((l, i) => gsap.to(l, { fill: i === idx ? "var(--paper)" : "var(--ink)", duration: 0.6 }));
      stages.forEach((s, i) => gsap.to(s, { opacity: i === idx ? 1 : 0.28, duration: 0.6, ease: "power2.out" }));
    };
    stages.forEach((s, i) => {
      ScrollTrigger.create({ trigger: s, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && setActive(i) });
    });
    setActive(0);

    let progress = 0;
    let idle = 0;
    let visible = false;
    ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onUpdate: (self) => { progress = self.progress; }, onToggle: (self) => { visible = self.isActive; } });
    const draw = () => {
      if (!visible) return;
      idle += 0.0012;
      dots.forEach((d, i) => {
        const s = seeds[i];
        const t = (s.phase + progress * 3 * s.speed + idle * s.speed) % 1;
        const y = 40 + t * 580;
        const hw = halfWidthAt(y) * 0.8;
        const x = W / 2 + s.lane * hw + Math.sin((t + s.phase) * 12) * 3;
        d.setAttribute("cx", x.toFixed(1));
        d.setAttribute("cy", y.toFixed(1));
        d.setAttribute("opacity", String(t < 0.04 ? t * 25 : t > 0.96 ? (1 - t) * 25 : 0.9));
      });
    };
    gsap.ticker.add(draw);
    return () => gsap.ticker.remove(draw);
  });
  return <span ref={marker} hidden />;
}
