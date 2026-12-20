export function formatNumber(value: number, decimals = 0) {
  return value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function formatStat(value: number, opts: { decimals?: number; prefix?: string; suffix?: string } = {}) {
  return `${opts.prefix ?? ""}${formatNumber(value, opts.decimals ?? 0)}${opts.suffix ?? ""}`;
}
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export function shortDate(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}
