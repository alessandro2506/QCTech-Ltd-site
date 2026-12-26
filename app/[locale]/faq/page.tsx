import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { FaqAccordion } from "@/components/faq-accordion";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as "it" | "en";
  return {
    title: "FAQ",
    alternates: buildAlternates("/faq", loc),
    openGraph: {
      images: OG_IMAGES,
      url: buildAlternates("/faq", loc).canonical as string,
    },
  };
}

export default async function FAQPage() {
  const t = await getTranslations("FAQ");

  const items = Array.from({ length: 24 }, (_, idx) => idx + 1).map((i) => ({
    question: t(`q${i}` as "q1"),
    answer: t(`a${i}` as "a1"),
  }));

  return (
    <div className="page-top pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--light-primary)]">
          FAQ
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl">
          {t("title")}
        </h1>

        <div className="mt-10">
          <FaqAccordion items={items} />
        </div>

        <div className="mt-12 rounded-2xl border border-[var(--light-border)] bg-[var(--light-surface)] p-6 text-center">
          <p className="text-lg font-semibold text-[var(--light-emphasis)] sm:text-xl">
            {t("ctaTitle")}
          </p>
          <p className="mt-3 text-sm text-[var(--light-text-muted)]">
            {t("ctaBody")}
          </p>
          <Link
            href="/contatti"
            className="mt-4 inline-flex rounded-full bg-[var(--light-primary)] px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </div>
    </div>
  );
}
