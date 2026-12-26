"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { BUDGET_VALUES, DECISION_VALUES, TIMELINE_VALUES } from "@/lib/contact";

const inputClass =
  "w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-base text-[var(--light-text)] placeholder:text-slate-400 focus:border-[var(--light-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--light-primary)]/20";

export function FreeAuditForm() {
  const t = useTranslations("freeAudit.form");
  const tc = useTranslations("contactForm");
  const locale = useLocale();
  const concerns = t.raw("concerns") as string[];
  const noSiteOption = concerns[concerns.length - 1];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [concern, setConcern] = useState(concerns[0]);
  const [notes, setNotes] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [decision, setDecision] = useState("");
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const site = website.trim();
    if (!site && concern !== noSiteOption) {
      setError(t("errorWebsite"));
      setStatus("error");
      return;
    }
    if (!consentPrivacy) {
      setError(tc("errorConsent"));
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");

    const lines = [
      `${t("messageWebsite")}: ${site || "-"}`,
      `${t("messageConcern")}: ${concern}`,
    ];
    if (notes.trim()) lines.push(`${t("messageNotes")}: ${notes.trim()}`);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic: "audit",
          message: lines.join("\n"),
          section: "Free audit page",
          locale,
          company,
          phone,
          budget,
          timeline,
          decision,
          consentPrivacy,
          consentMarketing,
          website: hp,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || t("errorGeneric"));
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
      <div
        role="status"
        className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-base font-medium text-emerald-800"
      >
        {t("success")}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4" noValidate>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
        {t("name")}
        <input
          required
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("namePlaceholder")}
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
        {t("email")}
        <input
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("emailPlaceholder")}
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
        {t("website")}
        <input
          type="text"
          inputMode="url"
          autoComplete="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder={t("websitePlaceholder")}
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
        {t("concern")}
        <select
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          className={inputClass}
        >
          {concerns.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
        {t("notes")}
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={inputClass}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
          {tc("company")}
          <input type="text" autoComplete="organization" maxLength={200} value={company} onChange={(e) => setCompany(e.target.value)} className={inputClass} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
          {tc("phone")}
          <input type="tel" autoComplete="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
          {tc("budget")}
          <select value={budget} onChange={(e) => setBudget(e.target.value)} className={inputClass}>
            <option value="">{tc("budgetPlaceholder")}</option>
            {BUDGET_VALUES.map((v) => (<option key={v} value={v}>{tc(`budgetOptions.${v}`)}</option>))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
          {tc("timeline")}
          <select value={timeline} onChange={(e) => setTimeline(e.target.value)} className={inputClass}>
            <option value="">{tc("timelinePlaceholder")}</option>
            {TIMELINE_VALUES.map((v) => (<option key={v} value={v}>{tc(`timelineOptions.${v}`)}</option>))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--light-text)]">
          {tc("decision")}
          <select value={decision} onChange={(e) => setDecision(e.target.value)} className={inputClass}>
            <option value="">{tc("decisionPlaceholder")}</option>
            {DECISION_VALUES.map((v) => (<option key={v} value={v}>{tc(`decisionOptions.${v}`)}</option>))}
          </select>
        </label>
      </div>
      <div className="space-y-3 rounded-xl border border-[var(--light-border)] bg-[var(--light-surface)] p-4 text-sm font-normal text-[var(--light-text)]">
        <label className="flex items-start gap-3">
          <input type="checkbox" required checked={consentPrivacy} onChange={(e) => setConsentPrivacy(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--light-primary)]" />
          <span>
            {tc("consentPrivacyBefore")}
            <Link href="/privacy" className="font-semibold underline">{tc("consentPrivacyLink")}</Link>
            {tc("consentPrivacyAfter")}
          </span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={consentMarketing} onChange={(e) => setConsentMarketing(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--light-primary)]" />
          <span>{tc("consentMarketing")}</span>
        </label>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="audit-hp">Website</label>
        <input id="audit-hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>

      {status === "error" && error ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-1 rounded-xl bg-[var(--light-primary)] px-6 py-4 text-base font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
      >
        {status === "loading" ? t("sending") : t("submit")}
      </button>
      <p className="text-center text-xs text-[var(--light-text-muted)]">{t("privacy")}</p>
    </form>
  );
}
