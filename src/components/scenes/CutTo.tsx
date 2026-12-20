export default function CutTo() {
  return (
    <div className="relative min-h-[70vh] lg:min-h-[100vh] flex items-center justify-center bg-ink text-paper overflow-hidden" aria-hidden="true">
      <p className="display italic text-[clamp(4rem,16vw,17rem)]" data-split="words">CUT TO:</p>
      <p className="mono mono-sm absolute bottom-[calc(var(--letterbox-gap)+12px)] left-[4vw] text-paper-dim">INT. THE FUNNEL · DAY</p>
    </div>
  );
}
