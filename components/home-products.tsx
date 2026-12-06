import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

export async function HomeProducts() {
  const t = await getTranslations("homeProducts");
  const tPromo = await getTranslations("copilotPromo");
  const locale = await getLocale();
  const ownMenuHref =
    locale === "it" ? "https://ownmenu.co.uk/it/" : "https://ownmenu.co.uk";

  return (
    <section aria-labelledby="home-products-heading">
      <h2
        id="home-products-heading"
        className="text-2xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-3xl"
      >
        {t("title")}
      </h2>
      <p className="mt-2 max-w-2xl text-[var(--light-text-muted)]">{t("subtitle")}</p>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-[var(--light-border)] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-[var(--light-emphasis)]">
              {t("copilot.title")}
            </h3>
            <span className="rounded-full bg-[var(--light-primary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              {t("copilot.badge")}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--light-text-muted)]">
            {tPromo("body")}
          </p>
          <Link
            href={{ pathname: "/copilot-ltd", hash: "lista" }}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[var(--light-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {tPromo("cta")}
          </Link>
        </article>

        <article className="rounded-2xl border border-[var(--light-border)] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Image
              src="/quantis/quantis-mark.webp"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9"
            />
            <h3 className="text-lg font-bold text-[var(--light-emphasis)]">
              {t("quantis.title")}
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--light-text-muted)]">
            {t("quantis.body")}
          </p>
          <p className="mt-3 text-sm font-semibold text-[var(--light-text)]">
            {t("quantis.price")}
          </p>
          <Link
            href="/quantis-pa"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[var(--light-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {t("quantis.cta")}
          </Link>
        </article>

        <article className="rounded-2xl border border-[var(--light-border)] bg-white p-6 sm:p-8">
          <h3 className="text-lg font-bold text-[var(--light-emphasis)]">
            {t("ownmenu.title")}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--light-text-muted)]">
            {t("ownmenu.body")}
          </p>
          <p className="mt-3 text-sm font-semibold text-[var(--light-text)]">
            {t("ownmenu.price")}
          </p>
          <a
            href={ownMenuHref}
            target="_blank"
            rel="noopener"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[var(--light-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {t("ownmenu.cta")}
          </a>
        </article>
      </div>
    </section>
  );
}
