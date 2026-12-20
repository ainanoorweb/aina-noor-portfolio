export default function SceneHeader({
  number, label, title, id, className = "", tone = "paper",
}: { number: string; label: string; title: React.ReactNode; id: string; className?: string; tone?: "paper" | "ink" }) {
  return (
    <div className={className}>
      <p className={`mono flex items-center gap-3 mb-6 ${tone === "ink" ? "text-paper-dim" : "text-graphite-text"}`} data-reveal>
        <span>SC {number}</span>
        <span aria-hidden="true" className={`h-px w-10 shrink-0 ${tone === "ink" ? "bg-paper-dim" : "bg-graphite"}`} />
        <span className="min-w-0">{label}</span>
      </p>
      <h2 id={id} className="display text-[clamp(2.8rem,7.5vw,7.5rem)]" data-split="lines">
        {title}
      </h2>
    </div>
  );
}
