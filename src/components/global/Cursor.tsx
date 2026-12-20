"use client";
import { useEffect, useRef, useState } from "react";

/** Viewfinder-bracket cursor for fine pointers. Expands into a label from the nearest [data-cursor]. */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!mq.matches) return;
    document.documentElement.classList.add("has-cursor");
    const node = el.current!;
    node.style.display = "block";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = -100, ty = -100, x = -100, y = -100, raf = 0;
    const loop = () => {
      x += (tx - x) * (reduce ? 1 : 0.25);
      y += (ty - y) * (reduce ? 1 : 0.25);
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    let current = "";
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      node.style.opacity = "1";
      const t = (e.target as Element | null)?.closest?.("[data-cursor], a, button, [role='button'], input, textarea, select");
      let next = "";
      if (t) next = t.matches("input, textarea, select") ? "__text" : (t as HTMLElement).dataset.cursor || "OPEN";
      if (next !== current) { current = next; setLabel(next); }
    };
    const leave = () => { node.style.opacity = "0"; };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  const active = label && label !== "__text";
  const hidden = label === "__text";
  return (
    <div ref={el} aria-hidden="true" className="fixed left-0 top-0 z-[100] pointer-events-none text-paper mix-blend-difference" style={{ opacity: 0, display: "none" }}>
      <div
        className="relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-[width,height,opacity] duration-500"
        style={{ width: active ? 112 : 34, height: active ? 44 : 34, opacity: hidden ? 0 : 1, transitionTimingFunction: "cubic-bezier(0.76,0,0.24,1)" }}
      >
        {(["tl", "tr", "bl", "br"] as const).map((c) => (
          <span
            key={c}
            className="absolute w-2.5 h-2.5 border-current"
            style={{
              top: c[0] === "t" ? 0 : undefined, bottom: c[0] === "b" ? 0 : undefined,
              left: c[1] === "l" ? 0 : undefined, right: c[1] === "r" ? 0 : undefined,
              borderTopWidth: c[0] === "t" ? 1.5 : 0, borderBottomWidth: c[0] === "b" ? 1.5 : 0,
              borderLeftWidth: c[1] === "l" ? 1.5 : 0, borderRightWidth: c[1] === "r" ? 1.5 : 0,
            }}
          />
        ))}
        <span className={`mono mono-sm whitespace-nowrap transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}>{active ? label : ""}</span>
        {!active && <span className="absolute w-1 h-1 rounded-full bg-current" />}
      </div>
    </div>
  );
}
