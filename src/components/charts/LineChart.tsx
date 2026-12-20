import type { DailyPoint } from "@/content/charts";
import { CHART_SOURCE, chartTotal } from "@/content/charts";
import { shortDate, formatNumber } from "@/lib/format";

type Props = { id: string; data: DailyPoint[]; title: string; peakLabel: string; totalLabel: string; footnote?: string };

function niceMax(v: number) {
  const steps = [20, 40, 60, 80, 100, 120, 160, 200, 240, 300, 400, 500];
  for (const s of steps) if (s >= v * 1.02) return s;
  return Math.ceil(v / 100) * 100;
}

type Variant = { w: number; h: number; pad: { l: number; r: number; t: number; b: number }; font: number; every: number; suffix: string };

function Plot({ id, data, title, peakLabel, totalLabel, v, className }: Props & { v: Variant; className: string }) {
  const values = data.map((d) => d.conversations);
  const max = niceMax(Math.max(...values.map((x) => x ?? 0)));
  const iw = v.w - v.pad.l - v.pad.r;
  const ih = v.h - v.pad.t - v.pad.b;
  const x = (i: number) => v.pad.l + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (val: number) => v.pad.t + ih - (val / max) * ih;
  const base = v.pad.t + ih;

  // Contiguous runs of non-null values
  const runs: { i: number; v: number }[][] = [];
  let cur: { i: number; v: number }[] = [];
  values.forEach((val, i) => {
    if (val === null) { if (cur.length) runs.push(cur); cur = []; }
    else cur.push({ i, v: val });
  });
  if (cur.length) runs.push(cur);

  const peakVal = Math.max(...values.map((x) => x ?? -1));
  const peakIdx = values.indexOf(peakVal);
  const px = x(peakIdx), py = y(peakVal);
  const anchor = px > v.w - 150 ? "end" : px < v.pad.l + 120 ? "start" : "middle";
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t));
  const titleId = `${id}-${v.suffix}-title`;
  const descId = `${id}-${v.suffix}-desc`;
  const desc = `${totalLabel}. ${data.map((d) => `${shortDate(d.date)}: ${d.conversations ?? "paused"}`).join(", ")}.`;

  return (
    <svg
      viewBox={`0 0 ${v.w} ${v.h}`}
      className={`w-full h-auto overflow-visible ${className}`}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      data-chart
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{desc}</desc>
      {/* gridlines */}
      {ticks.map((t) => (
        <g key={t}>
          <line x1={v.pad.l} x2={v.w - v.pad.r} y1={y(t)} y2={y(t)} stroke="var(--graphite)" strokeWidth={0.5} opacity={t === 0 ? 1 : 0.6} />
          <text x={v.pad.l - 8} y={y(t)} dy="0.32em" textAnchor="end" fontSize={v.font} fill="var(--graphite-text)" fontFamily="var(--font-mono)" className="tabular">
            {t}
          </text>
        </g>
      ))}
      {/* x labels */}
      {data.map((d, i) =>
        i % v.every === 0 || i === data.length - 1 ? (
          <text key={d.date} x={x(i)} y={base + v.font * 2} textAnchor="middle" fontSize={v.font} fill="var(--graphite-text)" fontFamily="var(--font-mono)" letterSpacing="0.08em">
            {shortDate(d.date)}
          </text>
        ) : null,
      )}
      {/* areas */}
      {runs.map((r, k) =>
        r.length > 1 ? (
          <path
            key={`a${k}`}
            className="chart-area"
            d={`M${x(r[0].i)},${base} ${r.map((p) => `L${x(p.i)},${y(p.v)}`).join(" ")} L${x(r[r.length - 1].i)},${base} Z`}
            fill="var(--slate)"
            opacity={0.08}
          />
        ) : null,
      )}
      {/* paused bridges */}
      {runs.slice(1).map((r, k) => {
        const a = runs[k][runs[k].length - 1];
        const b = r[0];
        const mx = (x(a.i) + x(b.i)) / 2;
        const my = Math.min(y(a.v), y(b.v)) - 14;
        return (
          <g key={`b${k}`} className="chart-bridge">
            <line x1={x(a.i)} y1={y(a.v)} x2={x(b.i)} y2={y(b.v)} stroke="var(--graphite)" strokeWidth={1} strokeDasharray="3 5" />
            <text x={mx} y={Math.max(v.pad.t, my)} textAnchor="middle" fontSize={v.font} fill="var(--graphite-text)" fontFamily="var(--font-mono)" letterSpacing="0.14em">
              PAUSED
            </text>
          </g>
        );
      })}
      {/* lines */}
      {runs.map((r, k) =>
        r.length > 1 ? (
          <path
            key={`l${k}`}
            className="chart-line"
            d={r.map((p, j) => `${j ? "L" : "M"}${x(p.i)},${y(p.v)}`).join(" ")}
            fill="none"
            stroke="var(--ink)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ) : (
          <circle key={`l${k}`} cx={x(r[0].i)} cy={y(r[0].v)} r={2.5} fill="var(--ink)" />
        ),
      )}
      {/* points */}
      {runs.flat().map((p) => (
        <circle key={`p${p.i}`} cx={x(p.i)} cy={y(p.v)} r={2} fill="var(--paper)" stroke="var(--ink)" strokeWidth={1} className="chart-area" />
      ))}
      {/* peak */}
      <circle className="chart-peak" cx={px} cy={py} r={5.5} fill="var(--vermilion)" />
      <circle className="chart-peak" cx={px} cy={py} r={11} fill="none" stroke="var(--vermilion)" strokeWidth={0.75} />
      <text
        className="chart-peak-label"
        x={px + (anchor === "start" ? 14 : anchor === "end" ? -14 : 0)}
        y={py - 18}
        textAnchor={anchor}
        fontSize={v.font}
        fill="var(--ink)"
        fontFamily="var(--font-mono)"
        letterSpacing="0.12em"
        fontWeight={500}
      >
        {peakLabel}
      </text>
    </svg>
  );
}

export default function LineChart(props: Props) {
  const total = chartTotal(props.data);
  return (
    <figure className="bg-paper-2 rounded-[3px] p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <figcaption className="mono text-ink">{props.title}</figcaption>
        <p className="mono mono-sm text-graphite-text">{props.totalLabel}</p>
      </div>
      <Plot {...props} className="hidden sm:block" v={{ w: 820, h: 340, pad: { l: 40, r: 20, t: 44, b: 40 }, font: 11, every: 1, suffix: "lg" }} />
      <Plot {...props} className="sm:hidden" v={{ w: 340, h: 260, pad: { l: 30, r: 10, t: 44, b: 36 }, font: 10, every: props.data.length > 6 ? 3 : 1, suffix: "sm" }} />
      <div className="sr-only">
      <table>
        <caption>{props.title} (daily values approximate; total {formatNumber(total)})</caption>
        <thead><tr><th scope="col">Date</th><th scope="col">Conversations</th></tr></thead>
        <tbody>
          {props.data.map((d) => (
            <tr key={d.date}><td>{d.date}</td><td>{d.conversations ?? "Paused"}</td></tr>
          ))}
        </tbody>
      </table>
      </div>
      <p className="mono mono-sm text-graphite-text mt-6 normal-case tracking-[0.04em]">{CHART_SOURCE}</p>
      {props.footnote ? <p className="text-[14px] text-graphite-text mt-2">{props.footnote}</p> : null}
    </figure>
  );
}
