"use client";
import { useEffect, useRef } from "react";
import { LEADER_KEY } from "@/lib/leader";

/** Film leader (3–2–1 with a sweeping circle), ~2.2s. First visit only, skippable, never under reduced motion. Pure CSS + timers (no GSAP). */
export default function CountdownLeader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("show-leader")) return;
    const timers: number[] = [];
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem(LEADER_KEY, "1"); } catch {}
      window.dispatchEvent(new Event("leader:ending"));
      const el = root.current;
      if (el) {
        el.style.transition = "opacity .35s ease-out";
        el.style.opacity = "0";
      }
      timers.push(window.setTimeout(() => {
        html.classList.remove("show-leader");
        window.dispatchEvent(new Event("leader:done"));
      }, 360));
      window.removeEventListener("keydown", finish);
      window.removeEventListener("pointerdown", finish);
    };
    window.addEventListener("keydown", finish);
    window.addEventListener("pointerdown", finish);
    root.current?.classList.add("leader-run");
    ["2", "1"].forEach((n, i) => timers.push(window.setTimeout(() => { if (num.current) num.current.textContent = n; }, 600 * (i + 1))));
    timers.push(window.setTimeout(finish, 1950));
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("pointerdown", finish);
    };
  }, []);

  const c = 2 * Math.PI * 140;
  return (
    <div ref={root} className="leader fixed inset-0 z-[110] bg-paper items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="w-[min(70vw,70vh)] h-auto text-ink" fill="none" stroke="currentColor">
        <line x1="0" y1="200" x2="400" y2="200" strokeWidth="1" />
        <line x1="200" y1="0" x2="200" y2="400" strokeWidth="1" />
        <circle cx="200" cy="200" r="170" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="120" strokeWidth="1" />
        <circle
          className="leader-sweep"
          cx="200" cy="200" r="140"
          strokeWidth="60" stroke="var(--ink)" opacity="0.12"
          strokeDasharray={c}
          strokeDashoffset={c}
          transform="rotate(-90 200 200)"
          style={{ ["--c" as string]: c }}
        />
      </svg>
      <span ref={num} className="display absolute text-[min(32vw,32vh)] text-ink tabular leading-none">3</span>
      <span className="mono absolute bottom-[8vh] text-graphite-text">Press any key to skip</span>
    </div>
  );
}
