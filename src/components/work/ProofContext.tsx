"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Proof } from "@/content/proofs";
import { asset } from "@/lib/paths";
import { track } from "@/lib/analytics";
import { getLenis } from "@/components/global/SmoothScroll";

type Ctx = { open: (id?: string) => void; proofs: Proof[] };
const ProofCtx = createContext<Ctx>({ open: () => {}, proofs: [] });
export const useProofs = () => useContext(ProofCtx);

/** Accessible proof lightbox: native modal dialog (focus trap + Esc), arrow keys, pinch / tap to zoom. Images are shown untouched. */
export function ProofProvider({ proofs, children }: { proofs: Proof[]; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((id?: string) => {
    if (!proofs.length) return;
    const i = id ? Math.max(0, proofs.findIndex((p) => p.id === id)) : 0;
    opener.current = document.activeElement as HTMLElement | null;
    setIndex(i);
    setZoom(false);
    dialog.current?.showModal();
    getLenis()?.stop();
    track("proof_open", { proof: proofs[i].id });
  }, [proofs]);

  const go = useCallback((d: number) => {
    setZoom(false);
    setIndex((i) => (i + d + proofs.length) % proofs.length);
  }, [proofs.length]);

  useEffect(() => {
    const dlg = dialog.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };
    const onClose = () => { getLenis()?.start(); opener.current?.focus(); };
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => { dlg.removeEventListener("keydown", onKey); dlg.removeEventListener("close", onClose); };
  }, [go]);

  const p = proofs[index];
  return (
    <ProofCtx.Provider value={{ open, proofs }}>
      {children}
      {proofs.length > 0 && (
        <dialog
          ref={dialog}
          aria-label="Proof screenshots"
          aria-describedby="proof-caption"
          className="proof-lightbox fixed inset-0 m-0 w-screen h-[100dvh] max-w-none max-h-none bg-ink/95 text-paper p-0 backdrop:bg-ink/80"
          onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
        >
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4">
              <p className="mono mono-sm text-paper-dim tabular" aria-live="polite">
                Proof {String(index + 1).padStart(2, "0")} / {String(proofs.length).padStart(2, "0")} · {p.usedIn}
              </p>
              <button type="button" className="mono border border-paper rounded-full px-3.5 py-1.5 hover:bg-paper hover:text-ink" onClick={() => dialog.current?.close()} autoFocus>
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>
            <div
              className={`relative flex-1 min-h-0 ${zoom ? "overflow-auto" : "overflow-hidden flex items-center justify-center"} px-4 sm:px-16`}
              style={{ touchAction: "pan-x pan-y pinch-zoom" }}
              data-lenis-prevent
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={p.id}
                src={asset(`/proof/${p.file}`)}
                alt={`Screenshot: ${p.caption}`}
                width={p.width}
                height={p.height}
                onClick={() => setZoom((z) => !z)}
                className={zoom ? "max-w-none w-[220%] sm:w-[160%] h-auto cursor-zoom-out" : "max-h-full max-w-full w-auto h-auto object-contain cursor-zoom-in"}
                style={{ aspectRatio: `${p.width} / ${p.height}` }}
              />
            </div>
            <div className="px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
              <p id="proof-caption" className="text-[15px] max-w-[70ch]">
                <span className="mono mono-sm text-paper-dim mr-2">What it proves</span>{p.caption}
              </p>
              <div className="flex items-center gap-2">
                <a href={asset(`/proof/${p.file}`)} target="_blank" rel="noopener noreferrer" className="mono mono-sm link-u mr-3">Full size<span className="sr-only"> (opens in a new tab)</span></a>
                <button type="button" onClick={() => setZoom((z) => !z)} className="mono mono-sm border border-white/40 rounded-full px-3 py-1.5" aria-pressed={zoom}>
                  {zoom ? "Fit" : "Zoom"}
                </button>
                {proofs.length > 1 && (
                  <>
                    <button type="button" onClick={() => go(-1)} className="mono border border-white/40 rounded-full w-10 h-10" aria-label="Previous screenshot">←</button>
                    <button type="button" onClick={() => go(1)} className="mono border border-white/40 rounded-full w-10 h-10" aria-label="Next screenshot">→</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </dialog>
      )}
    </ProofCtx.Provider>
  );
}

export function ViewProofButton({ className = "" }: { className?: string }) {
  const { open, proofs } = useProofs();
  if (!proofs.length) return null;
  return (
    <button type="button" onClick={() => open()} className={`btn btn-ghost ${className}`} data-cursor="VIEW PROOF" aria-haspopup="dialog">
      <span className="tag-dot" aria-hidden="true" /> View proof <span className="mono mono-sm opacity-70">({proofs.length})</span>
    </button>
  );
}

export function StoryboardProof({ id, tilt = -1.5 }: { id: string; tilt?: number }) {
  const { open, proofs } = useProofs();
  const p = proofs.find((x) => x.id === id);
  if (!p) return null;
  return (
    <button
      type="button"
      onClick={() => open(id)}
      className="group relative block w-full text-left bg-paper p-3 pb-10 shadow-[0_1px_0_rgba(22,21,19,0.08),0_12px_30px_-18px_rgba(22,21,19,0.45)] transition-transform duration-700"
      style={{ transform: `rotate(${tilt}deg)`, transitionTimingFunction: "cubic-bezier(0.76,0,0.24,1)" }}
      data-cursor="VIEW PROOF"
    >
      <span aria-hidden="true" className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-rule/80 rotate-[-2deg]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(`/proof/thumbs/${p.id}.webp`)}
        alt=""
        width={1400}
        height={Math.round((1400 * p.height) / p.width)}
        loading="lazy"
        decoding="async"
        className="block w-full h-auto"
      />
      <span className="mono mono-sm absolute bottom-3 left-3 right-3 flex justify-between text-graphite-text">
        <span className="truncate pr-3">{p.caption}</span><span className="shrink-0 text-vermilion-deep">View proof<span aria-hidden="true"> →</span></span>
      </span>
    </button>
  );
}
