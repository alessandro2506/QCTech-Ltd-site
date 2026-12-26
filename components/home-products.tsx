import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { HomeProductTabs } from "@/components/home-product-tabs";

export async function HomeProducts() {
  const t = await getTranslations("homeProducts");
  const tPromo = await getTranslations("copilotPromo");
  const locale = await getLocale();
  const ownMenuHref =
    locale === "it" ? "https://ownmenu.co.uk/it/" : "https://ownmenu.co.uk";

  return (
    <section aria-labelledby="home-products-heading">
      <h2
        id="home-products-heading"
        className="text-2xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-3xl"
      >
        {t("title")}
      </h2>
      <p className="mt-2 max-w-2xl text-[var(--light-text-muted)]">{t("subtitle")}</p>

      <HomeProductTabs
        label={t("title")}
        items={[
          {
            id: "copilot",
            title: t("copilot.title"),
            badge: t("copilot.badge"),
            content: (
              <>
                <div className="svp-text">
                  <h3>{t("copilot.title")}</h3>
                  <p>{t("copilot.body")}</p>
                  <p className="mt-2 text-sm font-semibold text-[var(--light-primary)]">{t("copilot.status")}</p>
                </div>
                <Link
                  href={{ pathname: "/copilot-ltd", hash: "lista" }}
                  className="svp-cta"
                >
                  {tPromo("cta")}
                </Link>
              </>
            ),
          },
          {
            id: "quantis",
            title: t("quantis.title"),
            content: (
              <>
                <div className="svp-text">
                  <h3>{t("quantis.title")}</h3>
                  <p>{t("quantis.body")}</p>
                  <p className="svp-price">{t("quantis.price")}</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--light-primary)]">{t("quantis.status")}</p>
                </div>
                <Link href="/quantis-pa" className="svp-cta">
                  {t("quantis.cta")}
                </Link>
              </>
            ),
          },
          {
            id: "ownmenu",
            title: t("ownmenu.title"),
            content: (
              <>
                <div className="svp-text">
                  <h3>{t("ownmenu.title")}</h3>
                  <p>{t("ownmenu.body")}</p>
                  <p className="svp-price">{t("ownmenu.price")}</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--light-primary)]">{t("ownmenu.status")}</p>
                </div>
                <a
                  href={ownMenuHref}
                  target="_blank"
                  rel="noopener"
                  className="svp-cta"
                >
                  {t("ownmenu.cta")}
                </a>
              </>
            ),
          },
        ]}
      />
    </section>
  );
}
