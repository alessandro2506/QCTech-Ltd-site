import { PageHero } from "@/components/content-ui";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { FaqAccordion } from "@/components/faq-accordion";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { InBrief } from "@/components/in-brief";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as "it" | "en";
  const t = await getTranslations({ locale, namespace: "FAQ" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates("/faq", loc),
    openGraph: {
      images: OG_IMAGES,
      url: buildAlternates("/faq", loc).canonical as string,
    },
  };
}

export default async function FAQPage() {
  const t = await getTranslations("FAQ");
  const tc = await getTranslations("pageChips");

  const items = Array.from({ length: 24 }, (_, idx) => idx + 1).map((i) => ({
    question: t(`q${i}` as "q1"),
    answer: t(`a${i}` as "a1"),
  }));

  return (
    <div className="page-top pb-24">
      <PageHero
        eyebrow="FAQ"
        title={t("title")}
        intro={tc("faqIntro")}
        chips={tc.raw("faq") as string[]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />
      <InBrief variant="faq" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mt-4">
          <FaqAccordion items={items} />
        </div>

        <div className="ds-card ds-card--lilac mt-12 p-6 text-center">
          <p className="text-lg font-semibold text-[var(--light-emphasis)] sm:text-xl">
            {t("ctaTitle")}
          </p>
          <p className="mt-3 text-sm text-[var(--light-text-muted)]">
            {t("ctaBody")}
          </p>
          <Link
            href="/contatti"
            className="ds-btn ds-btn--primary mt-4"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </div>
    </div>
  );
}
