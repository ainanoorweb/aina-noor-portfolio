// GA4 hook. Disabled until NEXT_PUBLIC_GA_ID is set.
export type AnalyticsEvent =
  | "cta_click"
  | "scene_view"
  | "case_study_open"
  | "proof_open"
  | "form_submit"
  | "whatsapp_click";

type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!process.env.NEXT_PUBLIC_GA_ID || typeof gtag !== "function") return;
  gtag("event", event, params);
}
