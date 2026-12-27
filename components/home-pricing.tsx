import { getTranslations } from "next-intl/server";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";

type Plan = {
  name: string;
  label: string;
  price: string;
  desc: string;
  points: string[];
  cond: string;
  cta: string;
  badge?: string;
};

/** Tre card prezzi (mockup). Welcome sempre "£480 con condizioni", mai "da £480". */
export async function HomePricing({ bare = false }: { bare?: boolean } = {}) {
  const t = await getTranslations("homeV3.pricing");
  const plans: { key: string; plan: Plan; href: "/contatti" | "/audit-gratuito"; cls: string }[] = [
    { key: "starter", plan: t.raw("starter") as Plan, href: "/contatti", cls: "ds-card" },
    { key: "pro", plan: t.raw("pro") as Plan, href: "/contatti", cls: "price-card--pro" },
    { key: "portals", plan: t.raw("portals") as Plan, href: "/contatti", cls: "ds-card ds-card--lilac" },
  ];

  const grid = (
    <div className="price-grid">
      {plans.map(({ key, plan, href, cls }) => (
        <article key={key} className={`price-card ${cls}`}>
          {plan.badge ? <span className="price-badge">{plan.badge}</span> : null}
          <h3>{plan.name}</h3>
          <p className="price-tag">
            <small>{plan.label}</small>
            {plan.price}
          </p>
          <p className="price-desc">{plan.desc}</p>
          <ul className="ds-check">
            {plan.points.map((point) => (
              <li key={point}>
                <Check aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="price-cond">{plan.cond}</p>
          <Link
            href={href}
            className={`ds-btn ds-btn--block mt-5 ${key === "pro" ? "ds-btn--glow" : "ds-btn--outline"}`}
          >
            {plan.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </article>
      ))}
    </div>
  );

  if (bare) return grid;

  return (
    <section className="ds-section ds-section--tint" id="prezzi">
      <div className="ds-wrap">
        <div className="text-center">
          <span className="ds-eyebrow">{t("eyebrow")}</span>
          <h2 className="ds-title">{t("title")}</h2>
          <p className="ds-lead mx-auto">{t("lead")}</p>
        </div>
        {grid}
        <p className="price-extra text-center">
          <Link href="/prezzi">{t("all")}</Link>
        </p>
      </div>
    </section>
  );
}
