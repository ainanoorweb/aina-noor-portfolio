"use client";
import { scrollToTarget } from "@/components/global/SmoothScroll";

export default function ReplayButton() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget("opening-titles", { duration: 3.2 })}
      className="btn btn-ghost-light mt-10"
      data-cursor="REWIND"
    >
      <span aria-hidden="true">↺</span> Replay
    </button>
  );
}
