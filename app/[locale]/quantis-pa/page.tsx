import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { QuantisPaPage } from "@/components/quantis-pa-page";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "quantisPa" });
  const loc = locale as "it" | "en";

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: buildAlternates("/quantis-pa", loc),
    openGraph: {
      images: OG_IMAGES,
      url: buildAlternates("/quantis-pa", loc).canonical as string,
    },
  };
}

export default function QuantisPaRoutePage() {
  return <QuantisPaPage />;
}
