import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { ArrowRight, Cpu, Layers, Rocket, Sparkles } from "lucide-react";
import { PageHero } from "@/components/content-ui";
import { Link } from "@/i18n/routing";
const iconMap = {
  layers: Layers,
  cpu: Cpu,
  rocket: Rocket,
  sparkles: Sparkles,
} as const;

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const loc = locale as "it" | "en";
  return {
    title: t("visionTitle"),
    description: t("visionDescription"),
    alternates: buildAlternates("/vision", loc),
    openGraph: {
      images: OG_IMAGES,
      url: buildAlternates("/vision", loc).canonical as string,
    },
  };
}

export default async function VisionPage() {
  const t = await getTranslations("Vision");
  const values: Array<{
    icon: keyof typeof iconMap;
    title: string;
    body: string;
  }> = [
    { icon: "layers", title: t("values.v1_title"), body: t("values.v1_body") },
    { icon: "cpu", title: t("values.v2_title"), body: t("values.v2_body") },
    { icon: "rocket", title: t("values.v3_title"), body: t("values.v3_body") },
    {
      icon: "sparkles",
      title: t("values.v4_title"),
      body: t("values.v4_body"),
    },
  ];

  return (
    <div className="page-top relative">
      <PageHero
        eyebrow={t("hero.label")}
        title={t("hero.title")}
        intro={t("hero.subtitle")}
        chips={t.raw("chips") as string[]}
      />

      <div className="ds-wrap">
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section className="ds-card p-7">
            <h2 className="text-xl font-bold text-[var(--light-navy)]">{t("story.title")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--light-text-muted)]">
              {t("story.body")}
            </p>
          </section>
          <section className="ds-card ds-card--lilac p-7">
            <h2 className="text-xl font-bold text-[var(--light-navy)]">{t("team.title")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--light-text-muted)]">
              {t("team.body")}
            </p>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="ds-title !mt-0">{t("values.title")}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((p) => {
              const Icon = iconMap[p.icon];
              return (
                <div key={p.title} className="ds-card p-6">
                  <span className="ds-icon" aria-hidden>
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-[var(--light-navy)]">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--light-text-muted)]">
                    {p.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="fin-cta mb-16 mt-12 text-center">
          <h2 className="mx-auto">{t("cta.title")}</h2>
          <Link href="/contatti" className="ds-btn ds-btn--glow mt-6">
            {t("cta.button")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
      </div>
    </div>
  );
}
