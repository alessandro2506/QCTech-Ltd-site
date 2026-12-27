import { siteConfig } from "@/app.config";

/** Prezzi di partenza pubblici (sterline, IVA esclusa), allineati a Pricing. Welcome è condizionata ai primi 50 clienti. */
const OFFERS = [
  { from: 480, en: "Welcome offer: website for professionals and micro-businesses (first 50 clients, conditions apply)", it: "Offerta Welcome: sito per professionisti e microimprese (primi 50 clienti, con condizioni)" },
  { from: 900, en: "Landing page", it: "Landing page" },
  { from: 1200, en: "Brochure website", it: "Sito vetrina" },
  { from: 2800, en: "Brochure Pro website for structured SMEs", it: "Sito Vetrina Pro per PMI strutturate" },
  { from: 8000, en: "Corporate website", it: "Sito corporate" },
  { from: 10000, en: "Client portal, web app and workflow automation", it: "Portale clienti, web app e automazione dei flussi" },
] as const;

export function SchemaOrg({ locale }: { locale: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "@id": "https://www.qc-tech.co.uk/#organization",
        name: "QC Tech",
        legalName: "Quantum Code Technologies Ltd",
        alternateName: ["Quantum Code Technologies", "QC Tech Ltd"],
        description:
          "Quantum Code Technologies Ltd (QC Tech) is a UK company registered in Bishop's Stortford. New websites, redesigns, web apps and e-commerce for studios, trades and restaurants, serving Hertfordshire, London and Cambridge.",
        url: "https://www.qc-tech.co.uk",
        logo: "https://www.qc-tech.co.uk/logo-full.svg",
        email: "hello@qc-tech.co.uk",
        telephone: "+447754812247",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },
        identifier: {
          "@type": "PropertyValue",
          name: "Companies House Number",
          value: "17317573",
        },
        sameAs: [
          "https://find-and-update.company-information.service.gov.uk/company/17317573",
        ],
        areaServed: [
          { "@type": "City", name: "Bishop's Stortford" },
          { "@type": "City", name: "Cambridge" },
          { "@type": "City", name: "London" },
          { "@type": "AdministrativeArea", name: "Hertfordshire" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        serviceType: [
          "Web Development",
          "Mobile App Development",
          "E-commerce Development",
          "SEO Services",
          "Digital Marketing",
        ],
        priceRange: "££",
        knowsLanguage: ["en-GB", "it-IT"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: locale === "it" ? "Servizi e prezzi di partenza (sterline, IVA esclusa)" : "Services and starting prices (pounds sterling, excluding VAT)",
          itemListElement: OFFERS.map((o) => ({
            "@type": "Offer",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: o.from,
              priceCurrency: "GBP",
              valueAddedTaxIncluded: false,
            },
            itemOffered: {
              "@type": "Service",
              name: locale === "it" ? o.it : o.en,
              provider: { "@id": "https://www.qc-tech.co.uk/#organization" },
              areaServed: ["Hertfordshire", "London", "Cambridge", "Italy"],
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.qc-tech.co.uk/#website",
        url: "https://www.qc-tech.co.uk",
        name: "QC Tech",
        publisher: { "@id": "https://www.qc-tech.co.uk/#organization" },
        inLanguage: ["en-GB", "it-IT"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
