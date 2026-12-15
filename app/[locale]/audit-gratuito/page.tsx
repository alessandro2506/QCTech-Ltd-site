import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { buildAlternates, OG_IMAGES } from "@/lib/seo";
import { FreeAuditForm } from "@/components/free-audit-form";

type PageProps = { params: Promise<{ locale: string }> };

type Item = { title: string; body: string };
type Faq = { q: string; a: string };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "freeAudit" });
  const loc = locale as "it" | "en";
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: buildAlternates("/audit-gratuito", loc),
    openGraph: {
      images: OG_IMAGES,
      url: buildAlternates("/audit-gratuito", loc).canonical as string,
    },
  };
}

export default async function FreeAuditPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "freeAudit" });
  const points = t.raw("points") as string[];
  const checks = t.raw("checks.items") as Item[];
  const steps = t.raw("steps.items") as Item[];
  const faqs = t.raw("faq.items") as Faq[];

  return (
    <div className="page-top">
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-5">
        <div className="flex flex-col gap-5 lg:col-span-3">
          <span className="self-start rounded-full bg-[var(--light-surface)] px-4 py-2 text-sm font-semibold text-[var(--light-primary)]">
            {t("badge")}
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--light-text)] sm:text-5xl">
            {t("title")}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--light-text-muted)]">
            {t("intro")}
          </p>
          <ul className="mt-2 flex flex-col gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base text-[var(--light-text)]">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--light-primary)]" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div
          id="audit-form"
          className="scroll-mt-28 rounded-2xl border border-[var(--light-border)] bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-8 lg:col-span-2"
        >
          <h2 className="text-2xl font-bold text-[var(--light-text)]">{t("form.title")}</h2>
          <p className="mb-5 mt-1 text-sm text-[var(--light-text-muted)]">{t("form.hint")}</p>
          <FreeAuditForm />
        </div>
      </section>

      <section className="border-y border-[var(--light-border)] bg-[var(--light-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--light-text)]">
            {t("checks.title")}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map((c, i) => (
              <div key={c.title} className="rounded-2xl border border-[var(--light-border)] bg-white p-6">
                <span className="text-sm font-bold text-[var(--light-primary)]">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--light-text)]">{c.title}</h3>
                <p className="mt-2 text-[var(--light-text-muted)]">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--light-text)]">{t("steps.title")}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-[var(--light-border)] bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--light-text)] text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--light-text)]">{s.title}</h3>
              <p className="mt-2 text-[var(--light-text-muted)]">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[var(--light-border)] bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--light-text)]">{t("faq.title")}</h2>
          <div className="mt-6 divide-y divide-[var(--light-border)]">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="text-lg font-semibold text-[var(--light-text)]">{f.q}</h3>
                <p className="mt-2 text-[var(--light-text-muted)]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--light-text)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-14 sm:px-6">
          <h2 className="max-w-xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t("final.title")}
          </h2>
          <a
            href="#audit-form"
            className="rounded-xl bg-white px-7 py-4 text-base font-semibold text-[var(--light-text)] transition hover:bg-slate-100"
          >
            {t("final.button")}
          </a>
        </div>
      </section>
    </div>
  );
}
