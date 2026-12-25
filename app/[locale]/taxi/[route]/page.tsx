import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/home/SiteShell";
import { PageHero } from "@/components/home/PageHero";
import { ArrowIcon, ChevronDownIcon } from "@/components/home/icons";
import { getRoute, routes } from "@/content/routes";
import { resolveLocale } from "@/lib/i18n/config";
import { getT } from "@/lib/i18n/messages";
import { routeFacts, routeJsonLd, routeMetadata } from "@/lib/route-seo";

type Props = { params: Promise<{ locale: string; route: string }> };

/** Route pages exist in English only for now; /ro/taxi/… and the other languages answer 404. */
export function generateStaticParams() {
  return routes.map((r) => ({ locale: "en", route: r.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, route: slug } = await params;
  const route = getRoute(slug);
  if (!route || resolveLocale(locale) !== "en") return {};
  return routeMetadata(route);
}

export default async function RoutePage({ params }: Props) {
  const { locale, route: slug } = await params;
  const loc = resolveLocale(locale);
  const route = getRoute(slug);
  if (!route || loc !== "en") notFound();

  const t = getT(loc);
  const facts = routeFacts(route);
  const others = routes.filter((r) => r.slug !== route.slug);

  return (
    <SiteShell locale={loc}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: routeJsonLd(route) }} />
      <PageHero locale={loc} eyebrow="Luton Connect Taxis · Routes" title={route.title} lead={route.lead} photo={route.photo} />

      <section className="sec sec--light svc-intro">
        <div className="container intro__grid">
          <div>
            <p className="eyebrow" data-reveal>
              {t("services.page.nutshell")}
            </p>
            <p className="statement" data-reveal style={{ ["--d" as string]: "100ms" }}>
              Luton to {route.to}: about {route.miles} miles via {route.via}, {route.time}.
            </p>
            <p data-reveal style={{ ["--d" as string]: "200ms" }} className="svc-intro__cta">
              <NextLink className="link-arrow" href="/#quote">
                {t("services.page.getEstimate")} <ArrowIcon width={18} height={18} />
              </NextLink>
            </p>
          </div>
          <div>
            <p className="eyebrow" data-reveal>
              At a glance
            </p>
            <ul className="incl incl--rich">
              {facts.map(({ title, text }, i) => (
                <li key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--light svc-guide">
        <div className="container svc-guide__grid">
          {route.sections.map(({ title, text }, i) => (
            <article key={title} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec sec--dark faq">
        <div className="container faq__grid">
          <div>
            <p className="eyebrow" data-reveal>
              {t("services.page.faqEyebrow")}
            </p>
            <h2 className="display" data-reveal style={{ ["--d" as string]: "80ms" }}>
              {t("services.page.faqTitle")}
            </h2>
          </div>
          <div className="faq__list">
            {route.faqs.map(({ q, a }, i) => (
              <details key={q} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <summary>
                  <span>{q}</span>
                  <ChevronDownIcon width={22} height={22} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--light svc-guide">
        <div className="container svc-guide__grid">
          <article>
            <h2>More taxi routes from Luton</h2>
            <ul>
              {others.map((r) => (
                <li key={r.slug}>
                  <NextLink href={`/taxi/${r.slug}`}>Taxi from Luton to {r.short}</NextLink>
                </li>
              ))}
              <li>
                <NextLink href="/services/airport-transfers">Luton Airport taxis and all airport transfers</NextLink>
              </li>
              <li>
                <NextLink href="/blog/taxi-to-luton-airport-price">How much is a taxi to Luton Airport?</NextLink>
              </li>
            </ul>
          </article>
        </div>
      </section>
    </SiteShell>
  );
}
