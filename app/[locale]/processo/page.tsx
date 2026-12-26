import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { BulletList, Block, CtaBand, PageHero } from "@/components/content-ui";
import { ProcessSteps } from "@/components/home-method";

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
  const tc = await getTranslations({ locale, namespace: "pageChips" });
  return (
    <div className="page-top">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} chips={tc.raw("process") as string[]} />
      <section className="ds-wrap py-6">
        <ProcessSteps steps={t.raw("steps") as { title: string; body: string }[]} />
      </section>
      <Block title={t("needTitle")}>
        <BulletList items={t.raw("need") as string[]} />
      </Block>
      <CtaBand title={t("ctaTitle")} body={t("ctaBody")} audit={t("ctaAudit")} contact={t("ctaContact")} />
    </div>
  );
}
