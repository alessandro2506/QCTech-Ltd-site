import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { Link } from "@/i18n/routing";
import { BulletList, Block, CardGrid, DataTable, PageHero } from "@/components/content-ui";
import { IntroducerLeadForm } from "@/components/introducer-lead-form";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "introducerPage" });
  const alt = buildAlternates("/client-introducer", locale as "it" | "en");
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alt,
    openGraph: { images: OG_IMAGES, url: alt.canonical as string },
  };
}

export default async function IntroducerPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "introducerPage" });
  const jobSlug = locale === "it" ? "procacciatore-di-clienti" : "client-introducer";
  return (
    <div className="page-top">
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")}>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#lead-form" className="inline-flex items-center justify-center rounded-xl bg-[var(--light-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110">
            {t("ctaRegister")}
          </a>
          <Link href={{ pathname: "/careers/[slug]", params: { slug: jobSlug } }} className="inline-flex items-center justify-center rounded-xl border border-[var(--light-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--light-text)] transition hover:bg-[var(--light-surface)]">
            {t("ctaApply")}
          </Link>
        </div>
      </PageHero>

      <Block title={t("stepsTitle")}>
        <CardGrid numbered items={t.raw("steps") as { title: string; body: string }[]} />
      </Block>

      <Block title={t("ratesTitle")}>
        <p className="mb-4 max-w-3xl text-base text-[var(--light-text-muted)]">{t("ratesIntro")}</p>
        <DataTable head={t.raw("ratesHead") as string[]} rows={t.raw("rates") as string[][]} />
        <p className="mt-3 text-sm text-[var(--light-text-muted)]">{t("currencyNote")}</p>
      </Block>

      <Block title={t("maintenanceTitle")}>
        <BulletList items={t.raw("maintenance") as string[]} />
      </Block>

      <Block title={t("rulesTitle")}>
        <BulletList items={t.raw("rules") as string[]} />
      </Block>

      <Block title={t("notTitle")}>
        <BulletList items={t.raw("not") as string[]} />
      </Block>

      <section id="lead-form" className="mx-auto max-w-5xl scroll-mt-28 px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-[var(--light-border)] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[var(--light-emphasis)] sm:text-3xl">{t("formTitle")}</h2>
          <p className="mb-6 mt-2 max-w-2xl text-base text-[var(--light-text-muted)]">{t("formIntro")}</p>
          <IntroducerLeadForm />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-[var(--light-border)] bg-[var(--light-surface)] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[var(--light-emphasis)]">{t("applyTitle")}</h2>
          <p className="mt-2 max-w-2xl text-base text-[var(--light-text-muted)]">{t("applyBody")}</p>
          <Link href={{ pathname: "/careers/[slug]", params: { slug: jobSlug } }} className="mt-4 inline-flex rounded-xl bg-[var(--light-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110">
            {t("applyCta")}
          </Link>
          <p className="mt-5 text-sm text-[var(--light-text-muted)]">
            {t("seeAlso")}{" "}
            <Link href="/prezzi" className="font-semibold text-[var(--light-primary)] underline">{t("seeAlsoCta")}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
