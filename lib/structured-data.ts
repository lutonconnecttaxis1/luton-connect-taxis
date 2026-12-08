/**
 * schema.org data (JSON-LD) for the business and the service pages. Helps Google understand that
 * this is a taxi firm in Luton, which areas it serves, and how each page fits into the site.
 * Only facts from config/site.ts and the page's own text are used: no ratings, prices or hours.
 */
import { siteConfig } from "@/config/site";
import { absoluteUrl, localeInfo, type Locale } from "@/lib/i18n/config";

const site = siteConfig.url.replace(/\/$/, "");
export const businessId = `${site}/#business`;

/** "<" is escaped so the text can never close the script tag early. */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Places we serve. Named places Google can match to its own map entities. */
const areaServed = [
  { "@type": "City", name: "Luton" },
  { "@type": "Airport", name: "London Luton Airport", iataCode: "LTN" },
  { "@type": "Airport", name: "London Heathrow Airport", iataCode: "LHR" },
  { "@type": "Airport", name: "London Gatwick Airport", iataCode: "LGW" },
  { "@type": "Airport", name: "London Stansted Airport", iataCode: "STN" },
  { "@type": "Airport", name: "London City Airport", iataCode: "LCY" },
  { "@type": "AdministrativeArea", name: "Bedfordshire" },
  { "@type": "Country", name: "United Kingdom" },
];

function postalAddress() {
  const { lines, postcode } = siteConfig.address;
  return {
    "@type": "PostalAddress",
    streetAddress: lines.slice(0, -1).join(", "),
    addressLocality: lines[lines.length - 1],
    postalCode: postcode,
    addressCountry: "GB",
  };
}

/** The business itself (LocalBusiness), placed on the homepage. Other pages point to it by @id. */
export function businessJsonLd(locale: Locale, description: string): string {
  return toJsonLd({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: siteConfig.name,
    description,
    url: absoluteUrl(siteConfig.url, locale, ""),
    telephone: siteConfig.phone.tel,
    email: siteConfig.email,
    logo: `${site}/brand/logo-on-light.png`,
    image: `${site}/images/hero/hero-section-bg-1200.webp`,
    address: postalAddress(),
    areaServed,
    paymentAccepted: "Cash, Credit Card, Debit Card, Apple Pay, Google Pay",
    currenciesAccepted: "GBP",
    knowsLanguage: Object.values(localeInfo).map((l) => l.htmlLang),
    sameAs: Object.values(siteConfig.social),
  });
}

/** One service page: the taxi service, its breadcrumbs and its FAQs. */
export function serviceJsonLd(
  locale: Locale,
  slug: string,
  text: { name: string; description: string; faqs: Array<{ q: string; a: string }> },
): string {
  const url = absoluteUrl(siteConfig.url, locale, `/services/${slug}`);
  const graph: unknown[] = [
    {
      "@type": "TaxiService",
      "@id": `${url}#service`,
      name: text.name,
      description: text.description,
      url,
      inLanguage: localeInfo[locale].htmlLang,
      areaServed,
      provider: {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: siteConfig.name,
        telephone: siteConfig.phone.tel,
        address: postalAddress(),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: absoluteUrl(siteConfig.url, locale, "") },
        { "@type": "ListItem", position: 2, name: text.name, item: url },
      ],
    },
  ];
  if (text.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: text.faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  return toJsonLd({ "@context": "https://schema.org", "@graph": graph });
}
