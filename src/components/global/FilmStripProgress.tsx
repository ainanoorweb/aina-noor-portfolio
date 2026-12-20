"use client";
import { useEffect, useRef } from "react";

/** Thin vertical film strip on the right edge that fills with vermilion as you scroll. */
export default function FilmStripProgress() {
  const fill = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${Math.min(1, Math.max(0, p))})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return (
    <div aria-hidden="true" className="fixed right-2 top-[18vh] bottom-[18vh] w-[12px] z-[70] hidden md:block pointer-events-none">
      <div className="absolute inset-0 bg-ink rounded-[2px] overflow-hidden">
        <div ref={fill} className="absolute inset-0 bg-vermilion origin-top" style={{ transform: "scaleY(0)" }} />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(to bottom, var(--paper) 0 5px, transparent 5px 12px)",
            backgroundSize: "4px 12px",
            backgroundRepeat: "repeat-y",
            backgroundPosition: "4px 3px",
          }}
        />
      </div>
    </div>
  );
}
