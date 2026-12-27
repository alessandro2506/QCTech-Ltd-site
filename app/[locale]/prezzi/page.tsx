import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { Link } from "@/i18n/routing";
import { InBrief } from "@/components/in-brief";
import { BulletList, Block, CtaBand, DataTable, PageHero } from "@/components/content-ui";
import { HomePricing } from "@/components/home-pricing";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricingPage" });
  const alt = buildAlternates("/prezzi", locale as "it" | "en");
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alt,
    openGraph: { images: OG_IMAGES, url: alt.canonical as string },
  };
}

export default async function PricingPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pricingPage" });
  const tc = await getTranslations({ locale, namespace: "pageChips" });
  const head = t.raw("head") as string[];
  const maintRows = [
    t.raw("maintSite") as string[],
    t.raw("maintApp") as string[],
    t.raw("maintGbp") as string[],
    t.raw("maintSeo") as string[],
  ];

  return (
    <div className="page-top">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} chips={tc.raw("pricing") as string[]} />

      <InBrief variant="pricing" />

      <section className="ds-wrap pb-4 pt-10">
        <HomePricing bare />
      </section>

      <Block title={t("smeTitle")}>
        <DataTable head={head} rows={t.raw("sme") as string[][]} />
      </Block>

      <Block title={t("portalsTitle")} id="portals">
        <DataTable head={head} rows={t.raw("portals") as string[][]} />
        <div className="mt-6 rounded-2xl border border-[var(--light-border)] bg-[var(--light-surface)] p-5">
          <h3 className="text-lg font-semibold text-[var(--light-text)]">{t("ecomTitle")}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--light-text-muted)]">{t("ecomBody")}</p>
        </div>
      </Block>

      <Block title={t("maintTitle")}>
        <DataTable head={t.raw("maintHead") as string[]} rows={maintRows} />
        <p className="mt-3 text-sm text-[var(--light-text-muted)]">{t("maintNote")}</p>
      </Block>

      <Block title={t("otherTitle")}>
        <DataTable head={head} rows={t.raw("other") as string[][]} />
      </Block>

      <Block title={t("welcomeTitle")}>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--light-text)]">{t("welcome")}</p>
      </Block>

      <Block title={t("currencyTitle")}>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--light-text)]">{t("currencyBody")}</p>
      </Block>

      <Block title={t("payTitle")}>
        <BulletList items={[t("pay")]} />
        <p className="mt-4 text-sm">
          <Link href="/processo" className="font-semibold text-[var(--light-primary)] underline">
            {locale === "it" ? "Come lavoriamo" : "How we work"}
          </Link>
        </p>
      </Block>

      <CtaBand title={t("ctaTitle")} body={t("ctaBody")} audit={t("ctaAudit")} contact={t("ctaContact")} />
    </div>
  );
}
