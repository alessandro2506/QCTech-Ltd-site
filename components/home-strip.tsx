import { getTranslations } from "next-intl/server";
import { Gauge, Smartphone, Target, Timer } from "lucide-react";

const ICONS = [Smartphone, Gauge, Timer, Target];

export async function HomeStrip() {
  const t = await getTranslations("homeV3.strip");
  const items = t.raw("items") as string[];
  return (
    <section className="ds-strip" aria-label={t("title")}>
      <p className="ds-strip-title">{t("title")}</p>
      <ul className="ds-strip-list">
        {items.map((item, i) => {
          const Icon = ICONS[i] ?? Gauge;
          return (
            <li key={item}>
              <Icon className="h-5 w-5" aria-hidden />
              {item}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
