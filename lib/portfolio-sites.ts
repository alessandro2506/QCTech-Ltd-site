import { projects } from "@/lib/projects-data";

export const PORTFOLIO_IDS = [
  "manutenzione-uk",
  "studio-legale-uk-demo",
  "quipalermo",
  "hotel-boutique",
  "noleggio-con-conducente",
  "bed-and-breakfast",
  "traslochi",
  "ecommerce-demo",
  "consulenza-tributaria",
  "studio-fiscale-contabile",
  "educazione-cinofila",
  "ambulatorio-veterinario",
  "centro-cinofilo-demo",
] as const;

export type PortfolioId = (typeof PORTFOLIO_IDS)[number];

/** Home: sector samples only (QC Tech products live in their own section). */
export const HOME_PORTFOLIO_IDS: readonly PortfolioId[] = [
  "manutenzione-uk",
  "studio-legale-uk-demo",
  "ecommerce-demo",
  "traslochi",
  "hotel-boutique",
  "ambulatorio-veterinario",
];

const QUI_URL = projects.find((item) => item.id === "quipalermo")?.externalUrl;

export function isPortfolioId(value: string): value is PortfolioId {
  return (PORTFOLIO_IDS as readonly string[]).includes(value);
}

export function portfolioSrc(id: PortfolioId): string {
  return `/portfolio/${id}.webp`;
}

export function isOwnPortfolio(id: PortfolioId): boolean {
  switch (id) {
    case "quipalermo":
      return true;
    case "hotel-boutique":
    case "noleggio-con-conducente":
    case "bed-and-breakfast":
    case "manutenzione-uk":
    case "traslochi":
    case "studio-legale-uk-demo":
    case "ecommerce-demo":
    case "consulenza-tributaria":
    case "studio-fiscale-contabile":
    case "educazione-cinofila":
    case "ambulatorio-veterinario":
    case "centro-cinofilo-demo":
      return false;
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

export function portfolioExternalUrl(id: PortfolioId): string | undefined {
  switch (id) {
    case "quipalermo":
      return QUI_URL;
    case "hotel-boutique":
    case "noleggio-con-conducente":
    case "bed-and-breakfast":
    case "manutenzione-uk":
    case "traslochi":
    case "studio-legale-uk-demo":
    case "ecommerce-demo":
    case "consulenza-tributaria":
    case "studio-fiscale-contabile":
    case "educazione-cinofila":
    case "ambulatorio-veterinario":
    case "centro-cinofilo-demo":
      return undefined;
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}
