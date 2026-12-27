import { siteConfig } from "@/app.config";

export function SchemaOrg({ locale }: { locale: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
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
      },
      {
        "@type": "WebSite",
        "@id": "https://www.qc-tech.co.uk/#website",
        url: "https://www.qc-tech.co.uk",
        name: "QC Tech",
        publisher: { "@id": "https://www.qc-tech.co.uk/#organization" },
        inLanguage: ["en-GB", "it-IT"],
      },
      {
        "@type": "FAQPage",
        mainEntity:
          locale === "it"
            ? [
                {
                  "@type": "Question",
                  name: "Quanto costa un sito web?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Le landing page partono da €1.100. L'offerta Welcome è €490 per i primi 50 clienti, insieme al piano di manutenzione Basic (minimo 24 mesi) e con un ambito selezionato. Fuori dall'offerta, i siti vetrina partono da €1.400, la Vetrina Pro da €3.300 e i siti corporate da €9.500. Web app e portali partono da €11.900. Ogni progetto riceve un preventivo personalizzato.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Lavorate con aziende italiane?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Sì. Operiamo sia in UK che in Italia, con gestione di contenuti IT e EN, conformità GDPR e fatturazione in GBP ed EUR.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Cos'è l'audit gratuito del sito?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "L'audit gratuito è un'analisi del tuo sito attuale, che richiedi dal modulo nella pagina Audit gratuito. Entro 48 ore lavorative ti inviamo un breve video e un riepilogo scritto su cosa impedisce le conversioni, senza impegno.",
                  },
                },
              ]
            : [
                {
                  "@type": "Question",
                  name: "How much does a website cost?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Landing pages start from £900. Our Welcome offer is £480 for the first 50 clients, together with the Basic maintenance plan (minimum 24 months) and a selected scope. Outside the offer, brochure sites start from £1,200, Brochure Pro from £2,800 and corporate sites from £8,000. Web apps and portals start from £10,000. Every project gets a personalised quote.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you work with Italian companies?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. We operate across both UK and Italy, handling IT and EN content, GDPR compliance, and billing in both GBP and EUR.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is a free site audit?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "The free website audit is a review of your current site, requested through the form on our free audit page. Within 48 working hours we send you a short video walkthrough and a written summary of what is stopping conversions, with no obligation.",
                  },
                },
              ],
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
