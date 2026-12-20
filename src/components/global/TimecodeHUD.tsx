"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";

const RUNTIME_FRAMES = 24 * 60 * 24; // 00:24:00:00 at 24fps
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
function toTimecode(frames: number) {
  const f = frames % 24;
  const totalSec = Math.floor(frames / 24);
  return `${pad(totalSec / 3600)}:${pad((totalSec / 60) % 60)}:${pad(totalSec % 60)}:${pad(f)}`;
}

/** SC 03 · FEATURE PRESENTATIONS · 00:12:08:14, mapped to scroll progress. Bottom-left on desktop, slim top bar on mobile. */
export default function TimecodeHUD() {
  const tcRef = useRef<HTMLSpanElement>(null);
  const tcMobileRef = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState({ num: "00", title: "OPENING TITLES" });
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const tc = toTimecode(Math.round(p * RUNTIME_FRAMES));
      if (tcRef.current) tcRef.current.textContent = tc;
      if (tcMobileRef.current) tcMobileRef.current.textContent = tc;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const seen = new Set<string>();
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const num = el.dataset.scene || "";
          const title = el.dataset.sceneTitle || "";
          setScene({ num, title });
          const key = `${pathname}#${num}`;
          if (!seen.has(key)) { seen.add(key); track("scene_view", { scene: num, title, page: pathname }); }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const label = `SC ${scene.num} · ${scene.title}`;
  return (
    <>
      <span className="fixed bottom-[22px] left-[4vw] z-[70] hidden lg:block w-1.5 h-1.5 rounded-full bg-vermilion pointer-events-none" aria-hidden="true" />
      <div className="mono mono-sm fixed bottom-4 left-[calc(4vw+14px)] z-[70] hidden lg:flex items-center gap-1 text-paper mix-blend-difference pointer-events-none" aria-hidden="true">
        <span>{label} ·</span>
        <span ref={tcRef} className="tabular">00:00:00:00</span>
      </div>
      <div className="mono mono-sm fixed top-0 inset-x-0 z-[72] lg:hidden flex justify-between items-center px-4 h-6 bg-ink text-paper" aria-hidden="true">
        <span className="truncate pr-3">{label}</span>
        <span ref={tcMobileRef} className="tabular shrink-0">00:00:00:00</span>
      </div>
    </>
  );
}
