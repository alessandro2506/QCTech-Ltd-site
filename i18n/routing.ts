import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["it", "en"],
  defaultLocale: "en",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/servizi": { it: "/servizi", en: "/services" },
    "/vision": { it: "/vision", en: "/about" },
    "/faq": "/faq",
    "/blog": "/blog",
    "/progetti": { it: "/progetti", en: "/projects" },
    "/progetti/[slug]": { it: "/progetti/[slug]", en: "/projects/[slug]" },
    "/contatti": { it: "/contatti", en: "/contacts" },
    "/audit-gratuito": { it: "/audit-gratuito", en: "/free-website-audit" },
    "/copilot-ltd": "/copilot-ltd",
    "/quantis-pa": "/quantis-pa",
    "/privacy": "/privacy",
    "/termini": { it: "/termini", en: "/terms" },
    "/prezzi": { it: "/prezzi", en: "/pricing" },
    "/processo": { it: "/processo", en: "/process" },
    "/settori": { it: "/settori", en: "/sectors" },
    "/client-introducer": "/client-introducer",
    "/careers": { it: "/lavora-con-noi", en: "/careers" },
    "/careers/[slug]": { it: "/lavora-con-noi/[slug]", en: "/careers/[slug]" },
  },
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
