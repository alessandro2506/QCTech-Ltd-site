import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

type Sector = { title: string; body: string };

export async function HomeSectors() {
  const t = await getTranslations("home.sectors");
  const items = t.raw("items") as Sector[];

  return (
    <section id="settori" className="section-y bg-[var(--light-bg)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-2xl text-base text-[var(--light-text-muted)]">
          {t("intro")}
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-[var(--light-border)] bg-white p-5"
            >
              <h3 className="text-lg font-semibold text-[var(--light-text)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--light-text-muted)]">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/settori" className="font-semibold text-[var(--light-primary)] underline">
            {t("allLink")}
          </Link>
        </p>
        <Link
          href="/audit-gratuito"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[var(--light-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
