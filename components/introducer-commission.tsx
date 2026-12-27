import { getTranslations } from "next-intl/server";

type Tier = { range: string; rate: string; eur?: string };
type Bonus = { amount: string; body: string };

/**
 * Componente condiviso (landing Client Introducer e annuncio Careers):
 * 5 fasce con percentuale in evidenza, card manutenzione, card bonus, pill di conferma/protezione.
 * Testi in messages.introducerPage.commission.
 */
export async function IntroducerCommission() {
  const t = await getTranslations("introducerPage.commission");
  const tiers = t.raw("tiers") as Tier[];
  const bonus = t.raw("bonus") as Bonus[];
  const pills = t.raw("pills") as string[];

  return (
    <div className="ic">
      <h3 className="ic-title">{t("tiersTitle")}</h3>
      <ul className="ic-tiers">
        {tiers.map((tier) => (
          <li key={tier.range} className="ic-tier">
            <strong className="ic-rate">{tier.rate}</strong>
            <span className="ic-range">{tier.range}</span>
            {tier.eur ? <small className="ic-eur">{tier.eur}</small> : null}
          </li>
        ))}
      </ul>
      <p className="ic-note">{t("tiersNote")}</p>

      <div className="ic-cards">
        <div className="ic-card">
          <p className="ic-card-label">{t("maintenance.label")}</p>
          <p className="ic-card-big">{t("maintenance.rate")}</p>
          <p className="ic-card-body">{t("maintenance.body")}</p>
        </div>
        {bonus.map((b) => (
          <div key={b.amount} className="ic-card">
            <p className="ic-card-label">{t("bonusLabel")}</p>
            <p className="ic-card-big">{b.amount}</p>
            <p className="ic-card-body">{b.body}</p>
          </div>
        ))}
      </div>

      <ul className="ic-pills">
        {pills.map((pill) => (
          <li key={pill} className="ic-pill">
            {pill}
          </li>
        ))}
      </ul>
      <p className="ic-note">{t("currency")}</p>
    </div>
  );
}
