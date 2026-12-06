import { getTranslations } from "next-intl/server";
import {
  HomeServiceTabs,
  type HomeServiceTab,
} from "@/components/home-service-tabs";
import { servicePreview } from "@/lib/service-previews";

type ServiceRow = {
  id: string;
  title: string;
  description: string;
  fromPrice: string;
  previewAlt: string;
  tags: string[];
};

export async function HomeServiceRows() {
  const t = await getTranslations("home.services");
  const rows: HomeServiceTab[] = (t.raw("rows") as ServiceRow[]).map((row) => ({
    ...row,
    previewSrc: servicePreview(row.id).src,
  }));

  return (
    <section id="servizi" className="section-y bg-[var(--light-bg)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-2xl text-base text-[var(--light-text-muted)]">
          {t("intro")}
        </p>
        <HomeServiceTabs rows={rows} label={t("title")} />
      </div>
    </section>
  );
}
