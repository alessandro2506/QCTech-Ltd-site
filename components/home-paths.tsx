import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/routing";

type Path = {
  tag: string;
  headline: string;
  price: string;
  points: string[];
  cta: string;
};

export async function HomePaths({ bare = false }: { bare?: boolean } = {}) {
  const t = await getTranslations("home.paths");
  const sme = t.raw("sme") as Path;
  const portals = t.raw("portals") as Path;

  const cards: { key: string; path: Path; href: "/prezzi" | "/contatti" }[] = [
    { key: "sme", path: sme, href: "/prezzi" },
    { key: "portals", path: portals, href: "/contatti" },
  ];

  return (
    <section id={bare ? undefined : "percorsi"} className={bare ? "mt-10" : "section-y bg-[var(--light-surface)]"}>
      <div className={bare ? undefined : "mx-auto max-w-6xl px-4 sm:px-6"}>
        <h2 className="text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-2xl text-base text-[var(--light-text-muted)]">
          {t("intro")}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map(({ key, path, href }) => (
            <article
              key={key}
              className="flex flex-col rounded-2xl border border-[var(--light-border)] bg-white p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--light-primary)]">
                {path.tag}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[var(--light-emphasis)]">
                {path.headline}
              </h3>
              <p className="mt-2 text-base font-semibold text-[var(--light-text)]">
                {path.price}
              </p>
              <ul className="mt-5 space-y-3">
                {path.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-sm leading-relaxed text-[var(--light-text-muted)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-primary)]"
                      aria-hidden
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={href}
                className="mt-6 inline-flex w-fit items-center justify-center rounded-xl bg-[var(--light-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {path.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
