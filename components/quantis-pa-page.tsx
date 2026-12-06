import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { QuantisOpenButton } from "@/components/quantis-open-button";

type Plan = {
  name: string;
  price: string;
  setup: string;
  conversations: string;
  body: string;
};

export async function QuantisPaPage() {
  const t = await getTranslations("quantisPa");
  const plans = t.raw("plans.items") as Plan[];
  const steps = t.raw("how.steps") as { title: string; body: string }[];
  const chips = t.raw("where.chips") as string[];

  return (
    <div className="relative overflow-hidden pb-24">
      <section className="page-top relative px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl md:text-5xl">
              {t("hero.title")}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-[var(--light-text-muted)]">
              {t("hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contatti"
                className="inline-flex items-center justify-center rounded-full bg-[var(--light-primary)] px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {t("hero.ctaPrimary")}
              </Link>
              <QuantisOpenButton
                label={t("hero.ctaSecondary")}
                className="inline-flex items-center justify-center rounded-full border border-[var(--light-border)] bg-white px-7 py-3.5 text-sm font-semibold text-[var(--light-text)] transition hover:border-[var(--light-primary)]"
              />
            </div>
          </div>
          <div className="mx-auto">
            <div className="hero-quantis-halo">
              <div className="quantis-float quantis-float--hero" data-state="idle" data-ai-state="idle" aria-hidden>
                <span className="quantis-float-core">
                  <span className="quantis-float-stars" />
                  <span className="quantis-float-mark">
                    <Image
                      src="/quantis/quantis-mark-512.webp"
                      alt=""
                      width={512}
                      height={512}
                      sizes="(min-width: 1280px) 300px, 240px"
                      draggable={false}
                    />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-3xl">
          {t("how.title")}
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <article
              key={step.title}
              className="rounded-2xl border border-[var(--light-border)] bg-white p-6"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--light-primary)] text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[var(--light-emphasis)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--light-text-muted)]">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-3xl">
          {t("plans.title")}
        </h2>
        <p className="mt-2 text-sm text-[var(--light-text-muted)]">{t("plans.billing")}</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className="rounded-2xl border border-[var(--light-border)] bg-white p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[var(--light-emphasis)]">
                {plan.name}
              </h3>
              <p className="mt-2 text-base font-semibold text-[var(--light-text)]">
                {plan.price}
              </p>
              <p className="mt-1 text-sm text-[var(--light-text-muted)]">{plan.setup}</p>
              <p className="mt-1 text-sm text-[var(--light-text-muted)]">
                {plan.conversations}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--light-text)]">
                {plan.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-3xl">
          {t("where.title")}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-[var(--light-border)] bg-white px-4 py-2 text-sm text-[var(--light-text)]"
            >
              {chip}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-4 sm:px-6">
        <p className="text-xs leading-relaxed text-[var(--light-text-muted)]">
          {t("notes")}
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-xl px-4 text-center sm:px-6">
        <Link
          href="/contatti"
          className="inline-flex items-center justify-center rounded-full bg-[var(--light-primary)] px-8 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          {t("finalCta")}
        </Link>
      </section>
    </div>
  );
}
