"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { scenes } from "@/content/site";
import { scrollToTarget } from "./SmoothScroll";
import { getLenis } from "./SmoothScroll";

/** Header with wordmark + SCENES button that opens a full-screen, DVD-style scene index. */
export default function SceneMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/" || pathname === "";

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      getLenis()?.start();
      opener.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
    getLenis()?.stop();
  };
  const close = () => dialog.current?.close();

  const go = (id: string) => (e: React.MouseEvent) => {
    if (!onHome) {
      e.preventDefault();
      close();
      router.push(`/#${id}`);
      return;
    }
    e.preventDefault();
    close();
    requestAnimationFrame(() => scrollToTarget(id, { duration: 1.6 }));
  };

  return (
    <>
      <header className="fixed z-[75] top-6 lg:top-0 inset-x-0 flex items-center justify-between px-[4vw] h-12 lg:h-[calc(var(--letterbox-gap)-2px)] min-h-12 text-paper mix-blend-difference pointer-events-none">
        <Link href="/" className="display text-[22px] tracking-[0.06em] pointer-events-auto" aria-label="Aina Noor, home" data-cursor="HOME">
          AINA NOOR
        </Link>
        <button
          ref={opener}
          type="button"
          onClick={show}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="scene-menu"
          className="mono pointer-events-auto flex items-center gap-2 border border-current rounded-full px-3.5 py-1.5 hover:bg-paper hover:text-ink transition-colors"
          data-cursor="MENU"
        >
          <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
            <span className="w-[4px] h-[4px] bg-current" /><span className="w-[4px] h-[4px] bg-current" />
            <span className="w-[4px] h-[4px] bg-current" /><span className="w-[4px] h-[4px] bg-current" />
          </span>
          Scenes
        </button>
      </header>

      <dialog
        id="scene-menu"
        ref={dialog}
        aria-label="Scene selection"
        className="scene-menu fixed inset-0 m-0 w-screen h-[100dvh] max-w-none max-h-none bg-ink text-paper p-0 backdrop:bg-ink/60"
        onClick={(e) => { if (e.target === dialog.current) close(); }}
      >
        <div className="relative h-full overflow-y-auto px-[6vw] py-[8vh]" data-lenis-prevent>
          <div className="flex items-center justify-between mb-[6vh]">
            <p className="mono text-paper-dim">Scene selection · Main menu</p>
            <button type="button" onClick={close} className="mono border border-paper rounded-full px-3.5 py-1.5 hover:bg-paper hover:text-ink transition-colors" autoFocus>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
          <nav aria-label="Scenes">
            <ol className="grid gap-x-[5vw] md:grid-cols-2">
              {scenes.map((s) => (
                <li key={s.id} className="border-t border-white/15">
                  <Link
                    href={`/#${s.id}`}
                    onClick={go(s.id)}
                    className="group flex items-baseline gap-5 py-4 md:py-5"
                    data-cursor="PLAY"
                  >
                    <span className="mono text-paper-dim group-hover:text-vermilion transition-colors">SC {s.number}</span>
                    <span className="display text-[clamp(2rem,4.4vw,4.2rem)] group-hover:italic group-focus-visible:italic transition-all">
                      {s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="mono mono-sm text-paper-dim mt-[6vh]">Esc to close · Tab to move · Enter to play</p>
        </div>
      </dialog>
    </>
  );
}
