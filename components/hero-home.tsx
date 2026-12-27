"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Building2, MapPin, MessageCircle, ReceiptText, TrendingUp, Workflow } from "lucide-react";
import { QuantisFloat } from "@/components/quantis-float";
import { Link } from "@/i18n/routing";

export function HeroHome() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = sectionRef.current;
    if (!hero) return;

    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    let listening = false;
    let nextEvent: PointerEvent | null = null;

    const apply = () => {
      rafId = 0;
      const queued = nextEvent;
      nextEvent = null;
      if (queued) {
        const rect = hero.getBoundingClientRect();
        const width = rect.width || 1;
        const height = rect.height || 1;
        mx = ((queued.clientX - rect.left) / width) * 2 - 1;
        my = ((queued.clientY - rect.top) / height) * 2 - 1;
        mx = Math.max(-1, Math.min(1, mx));
        my = Math.max(-1, Math.min(1, my));
        px = queued.clientX - rect.left;
        py = queued.clientY - rect.top;
      }
      hero.style.setProperty("--mx", String(mx));
      hero.style.setProperty("--my", String(my));
      hero.style.setProperty("--px", `${px}px`);
      hero.style.setProperty("--py", `${py}px`);
    };

    const onMove = (event: PointerEvent) => {
      nextEvent = event;
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(apply);
    };

    const onEnter = () => hero.classList.add("is-pointer");
    const onLeave = () => hero.classList.remove("is-pointer");

    const attach = () => {
      if (listening || !fineQuery.matches || motionQuery.matches) return;
      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerenter", onEnter);
      hero.addEventListener("pointerleave", onLeave);
      listening = true;
    };

    const detach = () => {
      if (!listening) return;
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerenter", onEnter);
      hero.removeEventListener("pointerleave", onLeave);
      hero.classList.remove("is-pointer");
      listening = false;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      nextEvent = null;
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) attach();
      else detach();
    });
    observer.observe(hero);

    const onChange = () => {
      detach();
      if (hero.getClientRects().length > 0) attach();
    };
    fineQuery.addEventListener("change", onChange);
    motionQuery.addEventListener("change", onChange);

    return () => {
      observer.disconnect();
      fineQuery.removeEventListener("change", onChange);
      motionQuery.removeEventListener("change", onChange);
      detach();
    };
  }, []);

  const trust = t.raw("trust") as { title: string; sub: string }[];
  const cards = t.raw("cards") as { title: string; sub: string }[];
  const trustIcons = [Building2, MapPin, ReceiptText];
  const cardIcons = [TrendingUp, Workflow, MessageCircle];

  return (
    <section ref={sectionRef} className="hero-home">
      <div className="hero-aurora" aria-hidden>
        <span className="hero-aurora-blob hero-aurora-blob-a" />
        <span className="hero-aurora-blob hero-aurora-blob-b" />
        <span className="hero-aurora-blob hero-aurora-blob-c" />
        <span className="hero-aurora-spot" />
        <span className="hero-orb hero-orb-a" />
        <span className="hero-orb hero-orb-b" />
        <span className="hero-orb hero-orb-c" />
        <span className="hero-aurora-dots" />
      </div>
      <div className="hero-home-grid">
        <div className="hero-home-copy">
          <p className="hero-home-badge">
            <span className="hero-home-badge-dot" aria-hidden />
            {t("badge")}
          </p>

          <h1 className="hero-home-title" aria-label={t("headline")}>
            <span className="hero-home-title-line" aria-hidden>
              {t("headlineA")}{" "}
              <span className="hero-home-title-emphasis hero-home-title-swoosh">
                {t("headlineAEm")}
              </span>
            </span>
            <span className="hero-home-title-line" aria-hidden>
              {t("headlineB")}{" "}
              <span className="hero-home-title-emphasis hero-home-title-swoosh">
                {t("headlineBEm")}
              </span>
            </span>
          </h1>

          <p className="hero-home-support">{t("intro")}</p>
          <p className="hero-home-support hero-home-support--portals">{t("portalsSub")}</p>

          <div className="hero-home-cta">
            <Link href="/audit-gratuito" className="hero-home-cta-primary">
              {t("ctaPrimary")}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link
              href={{ pathname: "/servizi", hash: "portals" }}
              className="hero-home-cta-secondary"
            >
              {t("ctaSecondary")}
              <Workflow className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="hero-home-note">
            {t("reply")}{" "}
            <Link href="/progetti" className="hero-home-work-link">
              {t("ctaWork")}
            </Link>
          </p>

          <ul className="hero-home-trust" aria-label="QC Tech">
            {trust.map((item, i) => {
              const Icon = trustIcons[i] ?? Building2;
              return (
                <li key={item.title}>
                  <span className="hero-trust-icon" aria-hidden>
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <strong className="block font-semibold">{item.title}</strong>
                    {item.sub}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero-home-mark">
          <div className="hero-visual">
            <span className="hero-visual-bg" aria-hidden />
            <div className="hero-quantis-halo">
              <QuantisFloat placement="hero" />
            </div>
            {cards.map((card, i) => {
              const Icon = cardIcons[i] ?? Workflow;
              return (
                <div
                  key={card.title}
                  className={`hero-card hero-card--${["a", "b", "c"][i]}`}
                  aria-hidden
                >
                  <span className="hero-card-icon">
                    <Icon className="h-4 w-4" />
                  </span>
                  <strong>{card.title}</strong>
                  <span>{card.sub}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
