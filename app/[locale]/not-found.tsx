import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { QCTechLogo } from "@/components/qctech-logo";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "notFoundPage" });
  const link =
    "rounded-xl border border-[var(--light-border)] bg-white px-4 py-3 text-sm font-semibold text-[var(--light-text)] transition hover:bg-[var(--light-surface)]";
  return (
    <div className="page-top">
      <section className="mx-auto flex max-w-3xl flex-col items-start gap-5 px-4 pb-16 sm:px-6">
        <QCTechLogo variant="footer" onLight />
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--light-primary)]">404</p>
        <h1 className="text-4xl font-bold tracking-tight text-[var(--light-text)] sm:text-5xl">
          {t("title")}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-[var(--light-text-muted)]">{t("body")}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/audit-gratuito"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--light-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {t("audit")}
          </Link>
          <Link href="/contatti" className="inline-flex items-center justify-center rounded-xl border border-[var(--light-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--light-text)] transition hover:bg-[var(--light-surface)]">
            {t("contact")}
          </Link>
        </div>
        <h2 className="mt-4 text-lg font-semibold text-[var(--light-emphasis)]">{t("links")}</h2>
        <nav aria-label={t("links")} className="grid w-full gap-3 sm:grid-cols-2">
          <Link href="/" className={link}>{t("home")}</Link>
          <Link href="/servizi" className={link}>{t("services")}</Link>
          <Link href="/prezzi" className={link}>{locale === "it" ? "Prezzi" : "Pricing"}</Link>
          <Link href="/progetti" className={link}>{locale === "it" ? "Progetti" : "Projects"}</Link>
          <Link href="/faq" className={link}>FAQ</Link>
          <Link href="/blog" className={link}>Blog</Link>
        </nav>
      </section>
    </div>
  );
}
