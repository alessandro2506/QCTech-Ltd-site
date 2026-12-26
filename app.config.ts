/**
 * QC Tech — config non testuale (URL, contatti).
 * Le stringhe UI vivono in messages/{locale}.json.
 */
export const siteConfig = {
  name: "Quantum Code Technologies Ltd",
  shortName: "QC Tech",
  url: "https://www.qc-tech.co.uk",
  localeIt: "it_IT",
  localeEn: "en_GB",
  links: {
    email: "hello@qc-tech.co.uk",
    phone: "+44 7754 812247",
    whatsapp: "https://wa.me/447754812247",
  },
  address: {
    streetAddress: "Flat 3, Jackson Wharf, Adderley Road",
    addressLocality: "Bishop's Stortford",
    addressRegion: "Hertfordshire",
    postalCode: "CM23 3AX",
    addressCountry: "GB",
    full: "Flat 3, Jackson Wharf, Adderley Road, Bishop's Stortford, CM23 3AX",
  },
} as const;

/** Path senza prefisso locale (next-intl aggiunge /en se serve). */
export const navRoutes = [
  { href: "/" as const, key: "home" as const },
  { href: "/servizi" as const, key: "services" as const },
  { href: "/vision" as const, key: "vision" as const },
  { href: "/faq" as const, key: "faq" as const },
  { href: "/blog" as const, key: "blog" as const },
  { href: "/progetti" as const, key: "projects" as const },
  {
    href: "/copilot-ltd" as const,
    key: "copilot" as const,
    badgeKey: "copilotBadge" as const,
  },
  // wide: nel menu a pillola compaiono solo da 1280px in su (sotto restano nel menu mobile, nel footer e nella sitemap).
  { href: "/prezzi" as const, key: "pricing" as const, wide: true as boolean },
  { href: "/client-introducer" as const, key: "introducer" as const, wide: true as boolean },
  { href: "/audit-gratuito" as const, key: "freeAudit" as const },
  { href: "/contatti" as const, key: "contacts" as const },
];

/** Pagine raggiungibili da footer (e sitemap) ma non dal menu principale, per non affollare l'header. */
export const footerExtraRoutes = [
  { href: "/processo" as const, key: "process" as const },
  { href: "/settori" as const, key: "sectors" as const },
];
