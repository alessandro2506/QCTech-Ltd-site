"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

const input =
  "mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-base text-[var(--light-text)] shadow-sm outline-none focus:border-[var(--light-primary)] focus:ring-2 focus:ring-[var(--light-primary)]/20 disabled:opacity-60";
const label = "block text-sm font-medium text-[var(--light-text)]";
const SERVICES = ["web", "restyle", "ecommerce", "portals", "maintenance", "other"] as const;
const PUBLIC = ["yes", "no", "unknown"] as const;

export function IntroducerLeadForm() {
  const t = useTranslations("introducerLead");
  const locale = useLocale();
  const [f, setF] = useState({
    introducerName: "", introducerEmail: "", introducerPhone: "",
    company: "", contact: "", email: "", phone: "", location: "", sector: "",
    service: "", publicBody: "", notes: "",
  });
  const [informed, setInformed] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));
  const dis = status === "loading";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!informed || !privacy || !f.service || !f.publicBody) {
      setError(t("errorRequired"));
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/introducer-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, clientInformed: informed, privacyConsent: privacy, website: hp, locale }),
      });
      if (!res.ok) {
        setError(t("errorGeneric"));
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError(t("errorGeneric"));
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-base font-medium text-emerald-800">
        {t("success")}
      </div>
    );
  }

  const field = (k: keyof typeof f, lab: string, opts: { required?: boolean; type?: string; auto?: string } = {}) => (
    <div>
      <label htmlFor={`il-${k}`} className={label}>{lab}</label>
      <input
        id={`il-${k}`} name={k} type={opts.type ?? "text"} required={opts.required}
        autoComplete={opts.auto} maxLength={k === "notes" ? 4000 : 254}
        value={f[k]} onChange={set(k)} disabled={dis} className={input}
      />
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate>
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-[var(--light-emphasis)]">{t("yourDetails")}</legend>
        <div className="grid gap-4 sm:grid-cols-3">
          {field("introducerName", t("introducerName"), { required: true, auto: "name" })}
          {field("introducerEmail", t("introducerEmail"), { required: true, type: "email", auto: "email" })}
          {field("introducerPhone", t("introducerPhone"), { type: "tel", auto: "tel" })}
        </div>
      </fieldset>
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-[var(--light-emphasis)]">{t("leadDetails")}</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {field("company", t("company"), { required: true })}
          {field("contact", t("contact"), { required: true })}
          {field("email", t("email"), { required: true, type: "email" })}
          {field("phone", t("phone"), { type: "tel" })}
          {field("location", t("location"), { required: true })}
          {field("sector", t("sector"))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="il-service" className={label}>{t("service")}</label>
            <select id="il-service" required value={f.service} onChange={set("service")} disabled={dis} className={input}>
              <option value="">{t("servicePlaceholder")}</option>
              {SERVICES.map((s) => (<option key={s} value={s}>{t(`serviceOptions.${s}`)}</option>))}
            </select>
          </div>
          <div>
            <label htmlFor="il-public" className={label}>{t("publicBody")}</label>
            <select id="il-public" required value={f.publicBody} onChange={set("publicBody")} disabled={dis} className={input}>
              <option value="">{t("servicePlaceholder")}</option>
              {PUBLIC.map((s) => (<option key={s} value={s}>{t(s)}</option>))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="il-notes" className={label}>{t("notes")}</label>
          <textarea id="il-notes" rows={3} maxLength={4000} value={f.notes} onChange={set("notes")} disabled={dis} className={input} />
        </div>
      </fieldset>
      <div className="space-y-3 rounded-xl border border-[var(--light-border)] bg-[var(--light-surface)] p-4 text-sm text-[var(--light-text)]">
        <label className="flex items-start gap-3">
          <input type="checkbox" required checked={informed} onChange={(e) => setInformed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--light-primary)]" />
          <span>{t("informed")}</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" required checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--light-primary)]" />
          <span>
            {t("privacyBefore")}
            <Link href="/privacy" className="font-semibold underline">{t("privacyLink")}</Link>
            {t("privacyAfter")}
          </span>
        </label>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="il-hp">Website</label>
        <input id="il-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>
      {status === "error" && error ? (<p role="alert" className="text-sm font-medium text-red-700">{error}</p>) : null}
      <button type="submit" disabled={dis} className="rounded-xl bg-[var(--light-primary)] px-8 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
        {dis ? t("sending") : t("submit")}
      </button>
      <p className="text-xs text-[var(--light-text-muted)]">{t("remember")}</p>
    </form>
  );
}
