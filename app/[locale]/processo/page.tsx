import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { BulletList, Block, CardGrid, CtaBand, PageHero } from "@/components/content-ui";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "processPage" });
  const alt = buildAlternates("/processo", locale as "it" | "en");
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alt,
    openGraph: { images: OG_IMAGES, url: alt.canonical as string },
  };
}

export default async function ProcessPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "processPage" });
  return (
    <div className="page-top">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
        <CardGrid numbered items={t.raw("steps") as { title: string; body: string }[]} />
      </section>
      <Block title={t("needTitle")}>
        <BulletList items={t.raw("need") as string[]} />
      </Block>
      <CtaBand title={t("ctaTitle")} body={t("ctaBody")} audit={t("ctaAudit")} contact={t("ctaContact")} />
    </div>
  );
}
