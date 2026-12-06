"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import type { ContactTopic } from "@/lib/contact";

const TINTS = ["#1E6FDB", "#562AC5", "#0EA5A8"] as const;

type PlanItem = {
  name: string;
  price: string;
  oldPrice?: string;
  promo?: boolean;
};

type PlanTab = {
  id: string;
  topic?: ContactTopic;
  label: string;
  fromPrice: string;
  note: string;
  items: PlanItem[];
};

export function HomePlans() {
  const t = useTranslations("home.plans");
  const tabs = t.raw("tabs") as PlanTab[];
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id ?? "web");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (!active) return null;

  const select = (index: number, focus = false) => {
    const next = (index + tabs.length) % tabs.length;
    setActiveId(tabs[next].id);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onSelect = (tab: PlanTab) => {
    setActiveId(tab.id);
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "plan_tab", { plan: tab.id });
    }
  };

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        select(index + 1, true);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        select(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        select(0, true);
        break;
      case "End":
        event.preventDefault();
        select(tabs.length - 1, true);
        break;
    }
  };

  return (
    <section id="prezzi" className="section-y bg-[var(--light-bg)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-2xl text-base text-[var(--light-text-muted)]">
          {t("intro")}
        </p>

        <div className="svt">
          <div className="svt-list" role="tablist" aria-label={t("title")}>
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`plan-tab-${tab.id}`}
                aria-selected={tab.id === active.id}
                aria-controls={`plan-panel-${tab.id}`}
                tabIndex={tab.id === active.id ? 0 : -1}
                className="svt-tab"
                style={
                  { "--svc-tint": TINTS[index % TINTS.length] } as CSSProperties
                }
                onClick={() => onSelect(tab)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span className="svt-tab-name">{tab.label}</span>
                <span className="svt-tab-price">{tab.fromPrice}</span>
              </button>
            ))}
          </div>

          <div className="svt-stage">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                id={`plan-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`plan-tab-${tab.id}`}
                hidden={tab.id !== active.id}
                className="svt-plan"
              >
                <PlanPanel tab={tab} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanPanel({ tab }: { tab: PlanTab }) {
  const t = useTranslations("home.plans");

  return (
    <>
      <p className="text-2xl font-bold text-[var(--light-primary)]">
        {tab.fromPrice}
      </p>
      <p className="mt-2 text-sm text-[var(--light-text-muted)]">{tab.note}</p>
      <ul className="mt-5 space-y-2">
        {tab.items.map((item) =>
          item.promo ? (
            <li
              key={item.name}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-gradient-to-r from-amber-100 via-yellow-50 to-white px-4 py-3 text-sm shadow-[0_0_18px_rgba(245,158,11,0.25)]"
            >
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[var(--light-text)]">
                  {item.name}
                </span>
                <span className="rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {t("promoLabel")}
                </span>
              </span>
              <span className="flex items-baseline gap-2">
                {item.oldPrice ? (
                  <s className="text-[var(--light-text-muted)]">
                    {item.oldPrice}
                  </s>
                ) : null}
                <span className="text-base font-bold text-emerald-600">
                  {item.price}
                </span>
              </span>
            </li>
          ) : (
            <li
              key={item.name}
              className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--light-border)] py-2 text-sm last:border-0"
            >
              <span className="font-medium text-[var(--light-text)]">
                {item.name}
              </span>
              <span className="text-[var(--light-text-muted)]">
                {item.price}
              </span>
            </li>
          ),
        )}
      </ul>
      <Link
        href={{
          pathname: "/contatti",
          query: { topic: tab.topic ?? tab.id },
        }}
        className="mt-6 inline-flex rounded-xl bg-[var(--light-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
      >
        {t("cta")}
      </Link>
    </>
  );
}
