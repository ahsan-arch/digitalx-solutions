import factsData from "../../../data/facts.json";

const DOMAIN = "https://digitalx-solutions.com";

export const ORGANIZATION_ID = `${DOMAIN}/#organization`;
export const WEBSITE_ID = `${DOMAIN}/#website`;

export const REAL_SOCIAL_URLS = [
  "https://www.linkedin.com/company/digitalx-solutions-aus/",
  "https://www.facebook.com/people/Digitalx-solutions/61588252343955/",
  "https://www.instagram.com/digitalx_solutions/",
  "https://github.com/ahsan-arch/digitalx-solutions",
  "https://clutch.co/profile/digitalx-0-3",
  "https://www.youtube.com/@DigitalX-Solutions",
];

export const DEFAULT_AREA_SERVED = [
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "Canada" },
];

export const organizationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "DigitalX Solutions",
  alternateName: ["DigitalX", "DX Solutions"],
  url: DOMAIN,
  logo: `${DOMAIN}/icon.svg`,
  image: `${DOMAIN}/api/og`,
  email: factsData.company.primaryEmail,
  telephone: factsData.company.phoneAU,
  foundingDate: String(factsData.company.yearFounded),
  founder: {
    "@type": "Person",
    name: factsData.leadership.founder.fullName,
    jobTitle: factsData.leadership.founder.jobTitle,
    url: `${DOMAIN}/about/team/jazib-shahid`,
  },
  sameAs: REAL_SOCIAL_URLS,
  areaServed: DEFAULT_AREA_SERVED,
  description:
    "24/7 AI voice receptionists, under-60-second missed-call text-back, n8n workflow automation, and client-owned custom CRMs.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: factsData.company.primaryEmail,
    telephone: factsData.company.phoneAU,
    availableLanguage: ["en-US", "en-AU"],
    areaServed: ["AU", "US", "GB", "CA"],
  },
};

export const websiteSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "DigitalX Solutions",
  alternateName: ["DigitalX", "DX Solutions"],
  url: DOMAIN,
  description:
    "Never miss a call. 24/7 AI voice receptionists from $450/mo, <60s missed-call text-back & $0-seat custom CRMs for AU & US teams. Hear a live AI demo.",
  publisher: {
    "@id": ORGANIZATION_ID,
  },
  inLanguage: ["en-AU", "en-US"],
};

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${items[items.length - 1]?.url ?? DOMAIN}#breadcrumbs`,
    inLanguage: ["en-AU", "en-US"],
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  url,
  price = "450",
  areaServed = ["Australia", "United States", "United Kingdom", "Canada"],
}: {
  name: string;
  description: string;
  url: string;
  price?: string | number;
  areaServed?: string[];
}): Record<string, unknown> {
  const numericPrice = String(price).replace(/[^0-9.]/g, "") || "450";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    provider: {
      "@id": ORGANIZATION_ID,
    },
    areaServed: areaServed.map((country) => ({
      "@type": "Country",
      name: country,
    })),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: numericPrice,
      availability: "https://schema.org/InStock",
      url,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: numericPrice,
        priceCurrency: "USD",
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: "1",
          unitCode: "MON",
        },
        description: "Monthly managed service",
      },
    },
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: ["en-AU", "en-US"],
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
