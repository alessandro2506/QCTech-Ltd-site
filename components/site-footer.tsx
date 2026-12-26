"use client";

import { Globe, Mail, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { siteConfig, primaryNavRoutes, secondaryNavRoutes } from "@/app.config";
import { QCTechLogo } from "@/components/qctech-logo";
import { Link } from "@/i18n/routing";

const linkCls =
  "text-sm font-medium text-[var(--light-text-muted)] transition-colors hover:text-[var(--light-primary)]";

export function SiteFooter() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const th = useTranslations("hero");

  return (
    <footer className="site-footer relative border-t border-[var(--light-border)] bg-white">
      <div className="site-footer-top">
        <div className="flex items-start gap-4">
          <QCTechLogo variant="footer" onLight linkToHome />
          <div>
            <p className="text-lg font-bold text-[var(--light-navy)]">{siteConfig.name}</p>
            <p className="mt-1 max-w-xs text-sm text-[var(--light-text-muted)]">{th("tagline")}</p>
          </div>
        </div>
        <nav className="site-footer-nav" aria-label={tf("navLabel")}>
          <ul>
            {primaryNavRoutes.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="site-footer-nav-secondary">
            {secondaryNavRoutes.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {t(item.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/careers" className={linkCls}>
                {tf("careers")}
              </Link>
            </li>
            <li className="site-footer-lang">
              <Link href="/" locale="it" className={`${linkCls}${locale === "it" ? " font-bold text-[var(--light-primary)]" : ""}`}>
                {t("langIt")}
              </Link>
              <span aria-hidden className="text-[var(--light-border)]">/</span>
              <Link href="/" locale="en" className={`${linkCls}${locale === "en" ? " font-bold text-[var(--light-primary)]" : ""}`}>
                {t("langEn")}
              </Link>
            </li>
          </ul>
        </nav>
        <ul className="site-footer-contact">
          <li>
            <MapPin className="h-4 w-4 shrink-0 text-[var(--light-primary)]" aria-hidden />
            {siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}
          </li>
          <li>
            <Mail className="h-4 w-4 shrink-0 text-[var(--light-primary)]" aria-hidden />
            <a href={`mailto:${siteConfig.links.email}`} className={linkCls}>
              {siteConfig.links.email}
            </a>
          </li>
          <li>
            <Globe className="h-4 w-4 shrink-0 text-[var(--light-primary)]" aria-hidden />
            <a href={siteConfig.url} className={linkCls}>
              www.qc-tech.co.uk
            </a>
          </li>
        </ul>
      </div>
      <div className="site-footer-legal-bar text-[var(--light-text-muted)]">
        <div className="site-footer-legal">
          <p className="site-footer-facts">
            <span>{tf("legal")}</span>
            <span>{tf("companyNo")}</span>
            <span>{tf("registered")}</span>
            <span>{siteConfig.address.full}</span>
            <span>{tf("ico")}</span>
          </p>
          <p className="site-footer-legal-links">
            <Link href="/privacy" locale={locale} className="text-[var(--light-text-muted)] transition-colors hover:text-[var(--light-primary)]">
              {t("privacy")}
            </Link>
            <span className="text-[var(--light-border)]">·</span>
            <Link href="/termini" locale={locale} className="text-[var(--light-text-muted)] transition-colors hover:text-[var(--light-primary)]">
              {tf("terms")}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
