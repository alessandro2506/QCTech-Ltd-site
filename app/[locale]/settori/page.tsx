import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { Link } from "@/i18n/routing";
import { BulletList, Block, CtaBand, PageHero } from "@/components/content-ui";
import { HomeSectors } from "@/components/home-sectors";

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
  const tc = await getTranslations({ locale, namespace: "pageChips" });
  return (
    <div className="page-top">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
        chips={tc.raw("sectors") as string[]}
        visual={{ kind: "photo", src: "/photos/local-services.webp" }}
      />
      <HomeSectors compact />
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
