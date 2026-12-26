import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { Link } from "@/i18n/routing";
import { BulletList, Block, CardGrid, CtaBand, PageHero } from "@/components/content-ui";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sectorsPage" });
  const alt = buildAlternates("/settori", locale as "it" | "en");
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alt,
    openGraph: { images: OG_IMAGES, url: alt.canonical as string },
  };
}

export default async function SectorsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "sectorsPage" });
  const tHome = await getTranslations({ locale, namespace: "home.sectors" });
  return (
    <div className="page-top">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
        <CardGrid items={tHome.raw("items") as { title: string; body: string }[]} />
      </section>
      <Block title={t("workTitle")}>
        <BulletList items={t.raw("work") as string[]} />
        <p className="mt-5 text-sm text-[var(--light-text-muted)]">
          {t("portalsNote")}{" "}
          <Link href="/prezzi" className="font-semibold text-[var(--light-primary)] underline">
            {t("portalsCta")}
          </Link>
        </p>
      </Block>
      <CtaBand title={t("ctaTitle")} body={t("ctaBody")} audit={t("ctaAudit")} contact={t("ctaContact")} />
    </div>
  );
}
