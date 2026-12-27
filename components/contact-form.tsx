"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  BUDGET_VALUES,
  CONTACT_TOPICS,
  DECISION_VALUES,
  TIMELINE_VALUES,
  type ContactTopic,
  isContactTopic,
} from "@/lib/contact";
import { Link as IntlLink } from "@/i18n/routing";
import {
  formatPlanMessageBlock,
  type PlanForMessage,
} from "@/lib/format-plan-message";
import { trackAssistantEvent } from "@/lib/assistant-analytics";
import {
  DRAFT_UPDATED_EVENT,
  clearAssistantHandoff,
  readAssistantDraft,
} from "@/lib/assistant-storage";

type Props = {
  defaultTopic?: string;
  defaultPlan?: string;
  /** Id piano da query (?plan=) risolto lato server per evitare hydration mismatch. */
  initialPlanId?: string;
  defaultSection?: string;
};

function topicNeedsPlan(topic: ContactTopic | ""): boolean {
  return topic === "web" || topic === "mobile" || topic === "ecommerce" || topic === "presence";
}

const TOPIC_KEYS = {
  web: "topicWeb",
  restyle: "topicRestyle",
  ecommerce: "topicEcommerce",
  portals: "topicPortals",
  maintenance: "topicMaintenance",
  presence: "topicPresence",
  quantis: "topicQuantis",
  introducer: "topicIntroducer",
  mobile: "topicMobile",
  ownmenu: "topicOwnmenu",
  copilot: "topicCopilot",
  audit: "topicAudit",
  other: "topicOther",
} as const satisfies Record<ContactTopic, string>;

export function ContactForm({
  defaultTopic = "",
  defaultPlan = "",
  initialPlanId = "",
  defaultSection = "",
}: Props) {
  const t = useTranslations("contactForm");
  const tAssistant = useTranslations("assistant");
  const tWeb = useTranslations("pricingWeb");
  const tMob = useTranslations("pricingMobile");
  const tEco = useTranslations("pricingEcommerce");
  const tPres = useTranslations("pricingPresence");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [topic, setTopic] = useState<ContactTopic | "">(() =>
    isContactTopic(defaultTopic) ? defaultTopic : "",
  );
  const [selectedPlanId, setSelectedPlanId] = useState(initialPlanId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [messageExtra, setMessageExtra] = useState("");
  const [messageOther, setMessageOther] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [decision, setDecision] = useState("");
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [draftNotice, setDraftNotice] = useState(false);

  function applyStoredDraft() {
    const stored = readAssistantDraft();
    if (!stored) {
      setDraftNotice(false);
      return;
    }
    setTopic(stored.topic);
    if (topicNeedsPlan(stored.topic)) {
      setMessageExtra(stored.message);
      setMessageOther("");
    } else {
      setMessageOther(stored.message);
      setMessageExtra("");
    }
    setDraftNotice(true);
  }

  useEffect(() => {
    applyStoredDraft();
    const onUpdate = () => applyStoredDraft();
    window.addEventListener(DRAFT_UPDATED_EVENT, onUpdate);
    return () => window.removeEventListener(DRAFT_UPDATED_EVENT, onUpdate);
  }, []);

  const pricingPlans = useMemo((): PlanForMessage[] => {
    if (topic === "web")
      return (tWeb.raw("plans") as PlanForMessage[]) ?? [];
    if (topic === "mobile")
      return (tMob.raw("plans") as PlanForMessage[]) ?? [];
    if (topic === "ecommerce")
      return (tEco.raw("plans") as PlanForMessage[]) ?? [];
    if (topic === "presence")
      return (tPres.raw("plans") as PlanForMessage[]) ?? [];
    return [];
  }, [topic, tWeb, tMob, tEco, tPres]);

  const selectedPlan = useMemo(
    () => pricingPlans.find((p) => p.id === selectedPlanId),
    [pricingPlans, selectedPlanId],
  );

  const planBlock = useMemo(
    () => (selectedPlan ? formatPlanMessageBlock(selectedPlan) : ""),
    [selectedPlan],
  );

  const composedMessage = useMemo(() => {
    if (topicNeedsPlan(topic)) {
      const extra = messageExtra.trim();
      if (!planBlock) return extra;
      return extra ? `${planBlock}\n\n${extra}` : planBlock;
    }
    return messageOther;
  }, [topic, planBlock, messageExtra, messageOther]);

  const topicOptions = useMemo(
    () => [
      { value: "" as const, label: t("topicPlaceholder") },
      ...CONTACT_TOPICS.map((value) => ({ value, label: t(TOPIC_KEYS[value]) })),
    ],
    [t],
  );

  const planLabel = useMemo(() => defaultPlan.trim(), [defaultPlan]);
  const sectionLabel = useMemo(() => defaultSection.trim(), [defaultSection]);
  const visiblePlanLabel = selectedPlan?.name ?? planLabel;
  const hasSelectedTopic = topic !== "" && isContactTopic(topic);
  const currentTopicLabel = useMemo(
    () => (topic && isContactTopic(topic) ? t(TOPIC_KEYS[topic]) : ""),
    [topic, t],
  );

  const showPlanSelect = topicNeedsPlan(topic) && pricingPlans.length > 0;

  function syncContactQuery(params: {
    topic?: string;
    plan?: string;
    section?: string;
  }) {
    const next = new URLSearchParams(searchParams.toString());
    if (params.topic) next.set("topic", params.topic);
    else next.delete("topic");
    if (params.plan) next.set("plan", params.plan);
    else next.delete("plan");
    if (params.section) next.set("section", params.section);
    else next.delete("section");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!topic || !isContactTopic(topic)) {
      setErrorMessage(t("errorTopic"));
      setStatus("error");
      return;
    }
    if (!topicNeedsPlan(topic) && !messageOther.trim()) {
      setErrorMessage(t("errorMessageEmpty"));
      setStatus("error");
      return;
    }

    if (!consentPrivacy) {
      setErrorMessage(t("errorConsent"));
      setStatus("error");
      return;
    }

    const msg = composedMessage.trim();
    if (!msg) {
      setErrorMessage(t("errorMessageEmpty"));
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message: msg,
          plan: selectedPlan?.name ?? planLabel,
          section: sectionLabel,
          locale,
          company,
          phone,
          budget,
          timeline,
          decision,
          consentPrivacy,
          consentMarketing,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!res.ok) {
        setErrorMessage(data.error ?? t("errorGeneric"));
        setStatus("error");
        return;
      }
      setStatus("success");
      const submittedWithDraft = Boolean(readAssistantDraft());
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "generate_lead", {
          event_category: "contact_form",
          event_label: "form_contatti",
        });
      }
      trackAssistantEvent("contact_submit_with_draft", {
        contact_submit_with_draft: submittedWithDraft,
      });
      clearAssistantHandoff();
      setDraftNotice(false);
      setName("");
      setEmail("");
      setMessageExtra("");
      setMessageOther("");
      setSelectedPlanId("");
      setCompany("");
      setPhone("");
      setBudget("");
      setTimeline("");
      setDecision("");
      setConsentPrivacy(false);
      setConsentMarketing(false);
      setTopic(isContactTopic(defaultTopic) ? defaultTopic : "");
    } catch {
      setErrorMessage(t("errorNetwork"));
      setStatus("error");
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative space-y-5"
      onSubmit={onSubmit}
    >
      {draftNotice ? (
        <div
          className="rounded-xl border border-[var(--light-border)] bg-[var(--light-surface)] px-4 py-3 text-sm text-[var(--light-text)]"
          role="status"
        >
          <p>{tAssistant("draftBanner")}</p>
          <button
            type="button"
            className="mt-2 text-sm font-semibold text-[var(--light-primary)] underline"
            onClick={() => {
              clearAssistantHandoff();
              setDraftNotice(false);
            }}
          >
            {tAssistant("draftClear")}
          </button>
        </div>
      ) : null}
      {hasSelectedTopic ? (
        <div
          className="rounded-xl border border-[var(--light-border)] bg-[var(--light-surface)] px-4 py-3 text-sm text-[var(--light-text)]"
          role="status"
        >
          <span className="font-semibold text-[var(--light-emphasis)]">{t("quoteBanner")}</span>{" "}
          {t("topicWord")} <strong>{currentTopicLabel}</strong>
          {visiblePlanLabel ? (
            <>
              {" · "}
              {t("planWord")} <strong>{visiblePlanLabel}</strong>
            </>
          ) : null}
        </div>
      ) : null}

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-[var(--light-text)]"
        >
          {t("name")}
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={status === "loading"}
          className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-[var(--light-text)]"
        >
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
        />
      </div>
      <div>
        <label
          htmlFor="topic"
          className="block text-sm font-medium text-[var(--light-text)]"
        >
          {t("topic")}
        </label>
        <select
          id="topic"
          name="topic"
          required
          value={topic}
          onChange={(e) => {
            const v = e.target.value;
            const nextTopic = v === "" ? "" : isContactTopic(v) ? v : "";
            setTopic(nextTopic);
            setSelectedPlanId("");
            setStatus("idle");
            setErrorMessage("");
            syncContactQuery({ topic: nextTopic || undefined });
          }}
          disabled={status === "loading"}
          className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
        >
          {topicOptions.map((opt) => (
            <option key={opt.value || "empty"} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {showPlanSelect ? (
        <div>
          <label
            htmlFor="contact-plan"
            className="block text-sm font-medium text-[var(--light-text)]"
          >
            {t("selectPlan")}
          </label>
          <select
            id="contact-plan"
            name="plan"
            value={selectedPlanId}
            onChange={(e) => {
              const nextPlanId = e.target.value;
              const nextPlanName =
                pricingPlans.find((p) => p.id === nextPlanId)?.name ?? "";
              setSelectedPlanId(nextPlanId);
              setStatus("idle");
              setErrorMessage("");
              syncContactQuery({
                topic: topic || undefined,
                plan: nextPlanName || undefined,
              });
            }}
            disabled={status === "loading"}
            className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
          >
            <option value="">{t("selectPlanPlaceholder")}</option>
            {pricingPlans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {topicNeedsPlan(topic) ? (
        <div>
          <span className="block text-sm font-medium text-[var(--light-text)]">
            {t("message")}
          </span>
          <div className="mt-1.5 overflow-hidden rounded-xl border border-[var(--light-border)] bg-white ring-[var(--light-primary)]/40 focus-within:ring-2">
            {planBlock ? (
              <div className="border-b border-[var(--light-border)] bg-[var(--light-surface)] px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--light-primary)]">
                  {t("messagePlanIncluded")}
                </p>
                <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm font-semibold leading-relaxed text-[var(--light-text)]">
                  {planBlock}
                </pre>
              </div>
            ) : null}
            <label htmlFor="message-extra" className="sr-only">
              {t("messageDetailsLabel")}
            </label>
            <textarea
              id="message-extra"
              name="messageExtra"
              rows={4}
              value={messageExtra}
              onChange={(e) => setMessageExtra(e.target.value)}
              disabled={status === "loading"}
              placeholder={t("messagePlaceholder")}
              className="w-full resize-y border-0 bg-transparent px-4 py-3 text-sm text-[var(--light-text)] outline-none ring-0 placeholder:text-[var(--light-text-muted)] focus:ring-0 disabled:opacity-60"
            />
          </div>
        </div>
      ) : (
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-[var(--light-text)]"
          >
            {t("message")}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={messageOther}
            onChange={(e) => setMessageOther(e.target.value)}
            disabled={status === "loading"}
            className="mt-1.5 w-full resize-y rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
            placeholder={t("messagePlaceholder")}
          />
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-[var(--light-text)]">
            {t("company")}
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            maxLength={200}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            disabled={status === "loading"}
            className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[var(--light-text)]">
            {t("phone")}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={status === "loading"}
            className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-[var(--light-text)]">
            {t("budget")}
          </label>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            disabled={status === "loading"}
            className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
          >
            <option value="">{t("budgetPlaceholder")}</option>
            {BUDGET_VALUES.map((v) => (
              <option key={v} value={v}>
                {t(`budgetOptions.${v}`)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="block text-sm font-medium text-[var(--light-text)]">
            {t("timeline")}
          </label>
          <select
            id="timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            disabled={status === "loading"}
            className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
          >
            <option value="">{t("timelinePlaceholder")}</option>
            {TIMELINE_VALUES.map((v) => (
              <option key={v} value={v}>
                {t(`timelineOptions.${v}`)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="decision" className="block text-sm font-medium text-[var(--light-text)]">
            {t("decision")}
          </label>
          <select
            id="decision"
            name="decision"
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            disabled={status === "loading"}
            className="mt-1.5 w-full rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-[var(--light-text)] shadow-sm outline-none ring-[var(--light-primary)]/40 transition placeholder:text-[var(--light-text-muted)] focus:border-[var(--light-primary)] focus:ring-2 disabled:opacity-60"
          >
            <option value="">{t("decisionPlaceholder")}</option>
            {DECISION_VALUES.map((v) => (
              <option key={v} value={v}>
                {t(`decisionOptions.${v}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-[var(--light-border)] bg-[var(--light-surface)] p-4">
        <label className="flex items-start gap-3 text-sm text-[var(--light-text)]">
          <input
            type="checkbox"
            name="consentPrivacy"
            required
            checked={consentPrivacy}
            onChange={(e) => setConsentPrivacy(e.target.checked)}
            disabled={status === "loading"}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--light-primary)]"
          />
          <span>
            {t("consentPrivacyBefore")}
            <IntlLink href="/privacy" className="font-semibold underline">
              {t("consentPrivacyLink")}
            </IntlLink>
            {t("consentPrivacyAfter")}
          </span>
        </label>
        <label className="flex items-start gap-3 text-sm text-[var(--light-text)]">
          <input
            type="checkbox"
            name="consentMarketing"
            checked={consentMarketing}
            onChange={(e) => setConsentMarketing(e.target.checked)}
            disabled={status === "loading"}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--light-primary)]"
          />
          <span>{t("consentMarketing")}</span>
        </label>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website-hp">Website</label>
        <input
          id="website-hp"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-[var(--light-primary)] py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {status === "loading" ? t("submitting") : t("submit")}
      </button>

      <p className="text-xs text-[var(--light-text-muted)]">{t("replyPromise")}</p>

      {status === "success" ? (
        <p className="text-sm font-medium text-[var(--light-primary)]" role="status">
          {t("success")}
        </p>
      ) : null}
      {status === "error" && errorMessage ? (
        <p className="text-sm font-medium text-red-600" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </motion.form>
  );
}
