"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";

const budgets = ["Under Rs 50,000 / month", "Rs 50,000 – 150,000 / month", "Rs 150,000+ / month", "Under $500 / month", "$500 – 2,000 / month", "$2,000+ / month", "Not sure yet"];
const services = ["Meta Ads", "Google Ads", "TikTok / LinkedIn Ads", "Social media management", "Content & creatives", "SEO", "Full funnel", "Team training"];
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

type Status = "idle" | "sending" | "success" | "error";

export default function BriefForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [utm, setUtm] = useState<Record<string, string>>({});

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    UTM_KEYS.forEach((k) => { const v = p.get(k); if (v) found[k] = v; });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(found);
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!site.formspreeId) {
      // mailto fallback: build a prefilled email
      e.preventDefault();
      const body = Array.from(data.entries())
        .filter(([k, v]) => !k.startsWith("_") && String(v).trim())
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      track("form_submit", { method: "mailto" });
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project brief from ${data.get("name") || "a new client"}`)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
      return;
    }
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      track("form_submit", { method: "formspree" });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const field = "w-full bg-transparent border-0 border-b border-ink/40 focus:border-vermilion focus:outline-none py-3 text-[17px] placeholder:text-graphite-text";
  const label = "mono mono-sm text-graphite-text";

  if (status === "success") {
    return (
      <div className="mt-8 py-12" role="status" aria-live="polite">
        <p className="display italic text-[clamp(2.2rem,4.5vw,4rem)]">That&rsquo;s a wrap.</p>
        <p className="text-[19px] mt-3">I&rsquo;ll reply within 24 hours.</p>
        {!site.formspreeId && <p className="text-graphite-text text-[15px] mt-3">Your email app should have opened with the brief. If it didn&rsquo;t, write to {site.email}.</p>}
        <button type="button" className="mono link-u mt-8" onClick={() => setStatus("idle")}>Send another brief</button>
      </div>
    );
  }

  return (
    <form
      action={site.formspreeId ? `https://formspree.io/f/${site.formspreeId}` : `mailto:${site.email}`}
      method="POST"
      encType={site.formspreeId ? undefined : "text/plain"}
      onSubmit={onSubmit}
      className="mt-8 grid gap-7 sm:grid-cols-2"
      noValidate={false}
    >
      <div>
        <label htmlFor="f-name" className={label}>Name *</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-email" className={label}>Email *</label>
        <input id="f-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="f-company" className={label}>Company / brand</label>
        <input id="f-company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="f-budget" className={label}>Monthly ad budget</label>
        <select id="f-budget" name="budget" className={`${field} appearance-none`} defaultValue="">
          <option value="" disabled>Choose a range</option>
          {budgets.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-service" className={label}>Service</label>
        <select id="f-service" name="service" className={`${field} appearance-none`} defaultValue="">
          <option value="" disabled>What do you need?</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className={label}>Message *</label>
        <textarea id="f-message" name="message" required rows={4} className={`${field} resize-y`} placeholder="What are you selling, and what does a great month look like?" />
      </div>
      {UTM_KEYS.map((k) => <input key={k} type="hidden" name={k} value={utm[k] ?? ""} />)}
      <input type="hidden" name="_subject" value="New project brief (portfolio)" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2 flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"} data-cursor="SEND">
          {status === "sending" ? "Sending…" : "Send the brief"} <span aria-hidden="true">→</span>
        </button>
        <p aria-live="polite" role="status" className="text-[15px]">
          {status === "error" && <span className="text-vermilion-deep">Something went wrong. Please email {site.email} or WhatsApp me instead.</span>}
        </p>
      </div>
    </form>
  );
}
