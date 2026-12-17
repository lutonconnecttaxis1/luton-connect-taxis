import type { Metadata } from "next";
import { airportFees } from "@/config/airport-fees";
import { pricingConfig } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import type { TaxiRoute } from "@/content/routes";
import { absoluteUrl } from "@/lib/i18n/config";
import { fitDescription } from "@/lib/i18n/seo";
import { businessId, toJsonLd } from "@/lib/structured-data";

/** Address of a route page. Route pages are English only, so there are no other-language versions. */
export const routeUrl = (slug: string) => absoluteUrl(siteConfig.url, "en", `/taxi/${slug}`);

/** Day-rate estimate for 1–4 passengers, from the same rates as the online estimate (whole pounds). */
export function dayFare(miles: number): number {
  return Math.round(pricingConfig.day.base + pricingConfig.day.perMile * miles);
}

/** The "At a glance" points shown on a route page. */
export function routeFacts(route: TaxiRoute): Array<{ title: string; text: string }> {
  const fee = route.airportFeeId ? airportFees.find((f) => f.id === route.airportFeeId) : undefined;
  const facts = [
    { title: "Distance", text: `About ${route.miles} miles by road, via ${route.via}.` },
    { title: "Journey time", text: `${route.time[0].toUpperCase()}${route.time.slice(1)}.` },
    {
      title: "Typical estimate",
      text: `Around £${dayFare(route.miles)} for 1–4 passengers between 06:00 and 23:00${
        route.airportFeeId ? ", plus the airport fee" : ""
      }. Night-time trips and groups of 5–6 use the night rate. This is an estimate, not a fixed price: get yours in seconds online.`,
    },
  ];
  if (route.airportFeeId) {
    facts.push({
      title: "Airport fee",
      text:
        fee && fee.dropoff !== null
          ? `The airport's drop-off charge is shown separately on your estimate and confirmed with your quote.`
          : `Any airport charge is confirmed with your quote.`,
    });
  }
  facts.push({ title: "Vehicles", text: "LEVC TX e (wheelchair accessible) or Mercedes Vito 114 for up to six passengers." });
  return facts;
}

export function routeMetadata(route: TaxiRoute): Metadata {
  const url = routeUrl(route.slug);
  const description = fitDescription(route.description);
  return {
    title: route.seoTitle,
    description,
    alternates: { canonical: url, languages: { "en-GB": url, "x-default": url } },
    openGraph: { title: route.seoTitle, description, url, siteName: siteConfig.name, locale: "en_GB", type: "website" },
  };
}

/** schema.org: the taxi service on this route, breadcrumbs and FAQs. */
export function routeJsonLd(route: TaxiRoute): string {
  const url = routeUrl(route.slug);
  const home = absoluteUrl(siteConfig.url, "en", "");
  return toJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${url}#service`,
        name: route.seoTitle,
        description: route.description,
        url,
        inLanguage: "en-GB",
        areaServed: [
          { "@type": "City", name: "Luton" },
          { "@type": "Place", name: route.to },
        ],
        provider: { "@type": "LocalBusiness", "@id": businessId, name: siteConfig.name, telephone: siteConfig.phone.tel },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: home },
          { "@type": "ListItem", position: 2, name: route.seoTitle, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: route.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  });
}
