import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, Globe2, Workflow } from "lucide-react";
import { Link } from "@/i18n/routing";

type Card = {
  title: string;
  sub: string;
  points: string[];
  priceLabel: string;
  price: string;
  priceAlt: string;
  note: string;
  cta: string;
};

/** Soluzioni: due card (Siti per PMI / Portali e Automazione). `bare` = senza sezione, usato in /servizi. */
export async function HomePaths({ bare = false }: { bare?: boolean } = {}) {
  const t = await getTranslations("homeV3.solutions");
  const sme = t.raw("sme") as Card;
  const portals = t.raw("portals") as Card;

  const cards = [
    { key: "sme", card: sme, href: "/prezzi" as const, Icon: Globe2, iconClass: "ds-icon ds-icon--blue", lilac: false },
    { key: "portals", card: portals, href: "/contatti" as const, Icon: Workflow, iconClass: "ds-icon ds-icon--violet", lilac: true },
  ];

  const grid = (
    <div className="sol-cards">
      {cards.map(({ key, card, href, Icon, iconClass, lilac }) => (
        <article
          key={key}
          id={key === "portals" ? "portals" : undefined}
          className={`ds-card sol-card scroll-mt-28${lilac ? " ds-card--lilac" : ""}`}
        >
          <span className={iconClass} aria-hidden>
            <Icon className="h-6 w-6" />
          </span>
          <h3>{card.title}</h3>
          <p className="sol-sub">{card.sub}</p>
          <ul className="ds-check">
            {card.points.map((point) => (
              <li key={point}>
                <Check aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="sol-price">
            <span>{card.priceLabel}</span>
            <strong>{card.price}</strong>
            {card.priceAlt ? <span>· {card.priceAlt}</span> : null}
          </p>
          <p className="sol-note">{card.note}</p>
          <div className="sol-card-foot">
            <Link href={href} className="ds-btn ds-btn--primary">
              {card.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );

  const guide = (
    <p className="price-extra">
      {t("guide")}{" "}
      <Link href="/prezzi">{t("guideLink")}</Link>
    </p>
  );

  if (bare) {
    return (
      <section className="mt-10">
        {grid}
        {guide}
      </section>
    );
  }

  return (
    <section id="percorsi" className="ds-section">
      <div className="ds-wrap">
        <div className="sol-grid">
          <div>
            <span className="ds-eyebrow">{t("eyebrow")}</span>
            <h2 className="ds-title">{t("title")}</h2>
            <p className="ds-lead">{t("lead")}</p>
          </div>
          {grid}
        </div>
        {guide}
      </div>
    </section>
  );
}
