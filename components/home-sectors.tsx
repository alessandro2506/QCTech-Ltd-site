import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Building2, Car, Truck, UtensilsCrossed, Wrench } from "lucide-react";
import { Link } from "@/i18n/routing";

type Item = { key: string; title: string; body: string };

const ICONS: Record<string, typeof Building2> = {
  hospitality: Building2,
  restaurants: UtensilsCrossed,
  chauffeur: Car,
  removals: Truck,
  local: Wrench,
};

const PHOTOS: Record<string, string> = {
  hospitality: "/photos/hospitality.webp",
  restaurants: "/photos/restaurants.webp",
  chauffeur: "/photos/chauffeur.webp",
  removals: "/photos/removals.webp",
  local: "/photos/local-services.webp",
};

export async function HomeSectors({ compact = false }: { compact?: boolean } = {}) {
  const t = await getTranslations("homeV3.sectors");
  const items = t.raw("items") as Item[];

  return (
    <section className="ds-section ds-section--tint" id="settori">
      <div className="ds-wrap">
        <div className="sec-panel">
          <div>
            <span className="ds-eyebrow">{t("eyebrow")}</span>
            <h2 className="ds-title">{t("title")}</h2>
            <p className="ds-lead">{t("lead")}</p>
            {compact ? null : (
              <Link href="/settori" className="ds-btn ds-btn--outline mt-6">
                {t("learn")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            )}
          </div>
          <div className="sec-grid">
            {items.map((item) => {
              const Icon = ICONS[item.key] ?? Building2;
              const wide = item.key === "local";
              return (
                <article key={item.key} className={wide ? "sec-wide" : "sec-card"}>
                  {wide ? (
                    <div className="sec-card-body">
                      <span className="ds-icon" aria-hidden>
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-3">{item.title}</h3>
                      <p>{item.body}</p>
                      {compact ? null : (
                        <Link href="/settori">
                          {t("learn")} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      )}
                    </div>
                  ) : null}
                  <div className="sec-card-photo">
                    <Image
                      src={PHOTOS[item.key]}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 20vw, (min-width:640px) 45vw, 100vw"
                      loading="lazy"
                    />
                    {!wide ? (
                      <span className="sec-card-icon" aria-hidden>
                        <Icon className="h-5 w-5" />
                      </span>
                    ) : null}
                  </div>
                  {!wide ? (
                    <div className="sec-card-body">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      {compact ? null : (
                        <Link href="/settori">
                          {t("learn")} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      )}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
        <p className="price-extra">{t("note")}</p>
      </div>
    </section>
  );
}
