import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { Link } from "@/i18n/routing";

export async function HomeFinalCta() {
  const t = await getTranslations("homeV3.final");
  const ticks = t.raw("ticks") as string[];

  return (
    <section className="ds-section">
      <div className="ds-wrap">
        <div className="fin-grid">
          <div className="fin-town">
            <Image
              src="/photos/hertfordshire.webp"
              alt={t("town.alt")}
              fill
              sizes="(min-width:900px) 40vw, 100vw"
              loading="lazy"
            />
            <div className="fin-town-card">
              <small>
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {t("town.small")}
              </small>
              <strong>{t("town.name")}</strong>
              <small className="mt-1">{t("town.sub")}</small>
            </div>
          </div>
          <div className="fin-cta">
            <h2>{t("title")}</h2>
            <p>{t("body")}</p>
            <ul>
              {ticks.map((tick) => (
                <li key={tick}>
                  <Check className="h-4 w-4" aria-hidden />
                  {tick}
                </li>
              ))}
            </ul>
            <Link href="/audit-gratuito" className="ds-btn ds-btn--glow">
              {t("cta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
