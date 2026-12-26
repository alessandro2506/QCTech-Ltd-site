import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { HeroHome } from "@/components/hero-home";
import { HomeServiceRows } from "@/components/home-service-rows";
import { HomeProjects } from "@/components/home-projects";
import { HomeMethod } from "@/components/home-method";
import { HomePlans } from "@/components/home-plans";
import { HomeFaq } from "@/components/home-faq";
import { HomeBlog } from "@/components/home-blog";
import { HomeFinalCta } from "@/components/home-final-cta";
import { HomeProducts } from "@/components/home-products";
import { HomePaths } from "@/components/home-paths";
import { HomeSectors } from "@/components/home-sectors";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const loc = locale as "it" | "en";
  const alternates = buildAlternates("/", loc);

  return {
    alternates,
    openGraph: {
      images: OG_IMAGES,
      url: alternates.canonical as string,
    },
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage() {
  return (
    <>
      <HeroHome />
      <HomePaths />
      <HomeServiceRows />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <HomeProducts />
      </div>
      <HomeSectors />
      <HomeProjects />
      <HomeMethod />
      <HomePlans />
      <HomeFaq />
      <HomeBlog />
      <HomeFinalCta />
    </>
  );
}
