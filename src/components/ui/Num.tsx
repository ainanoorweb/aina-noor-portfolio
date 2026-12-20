import { formatStat } from "@/lib/format";

/** A number rendered at its final value (no-JS / reduced motion), counted up by the RevealController when in view. */
export default function Num({
  value, decimals = 0, prefix = "", suffix = "", className = "",
}: { value: number; decimals?: number; prefix?: string; suffix?: string; className?: string }) {
  return (
    <span
      className={`tabular ${className}`}
      data-count={value}
      data-decimals={decimals}
      data-prefix={prefix}
      data-suffix={suffix}
    >
      {formatStat(value, { decimals, prefix, suffix })}
    </span>
  );
}
