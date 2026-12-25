import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Link } from "@/components/i18n/Link";
import { SiteShell } from "@/components/home/SiteShell";
import { PageHero } from "@/components/home/PageHero";
import { Services } from "@/components/home/Services";
import { ArrowIcon, ChevronDownIcon } from "@/components/home/icons";
import { getService, services } from "@/components/home/service-data";
import { siteConfig } from "@/config/site";
import { routes } from "@/content/routes";
import { locales, resolveLocale } from "@/lib/i18n/config";
import { getT } from "@/lib/i18n/messages";
import { fitDescription, pageMetadata } from "@/lib/i18n/seo";
import { serviceJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = resolveLocale(locale);
  const service = getService(slug);
  if (!service) return {};
  const t = getT(loc);
  return pageMetadata(loc, `/services/${service.slug}`, {
    title: serviceTitle(t, service.slug),
    description: serviceDescription(t, service.slug),
  });
}

type T = ReturnType<typeof getT>;

/** The title in search results: a keyword-led `seoTitle` where the service has one (e.g. "Luton Airport Taxi…"), else its name. */
function serviceTitle(t: T, slug: string): string {
  const key = `services.items.${slug}`;
  return t.has(`${key}.seoTitle`) ? t(`${key}.seoTitle`) : t(`${key}.name`);
}

/** The lead is trimmed so the call-to-action after it always fits in the search-result description. */
function serviceDescription(t: T, slug: string): string {
  return t("services.page.metaDescription", {
    lead: fitDescription(
      t(`services.items.${slug}.lead`),
      158 - t("services.page.metaDescription", { lead: "", phone: siteConfig.phone.display }).length,
    ),
    phone: siteConfig.phone.display,
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const loc = resolveLocale(locale);
  const service = getService(slug);
  if (!service) notFound();

  const t = getT(loc);
  const key = `services.items.${service.slug}`;
  const includes = t.list(`${key}.includes`);
  // Some services (e.g. wedding taxi hire) show titled points instead of a plain list.
  const features = t.has(`${key}.features`) ? t.raw<Array<{ title: string; text: string }>>(`${key}.features`) : null;
  const faqs = t.raw<Array<{ q: string; a: string }>>(`${key}.faqs`);
  const steps = t.raw<Array<{ title: string; text: string }>>("services.page.steps");
  // Longer, keyword-rich guide text (e.g. "Taxi to Luton Airport") for the services that have it.
  const sections = t.has(`${key}.sections`) ? t.raw<Array<{ title: string; text: string }>>(`${key}.sections`) : null;
  const jsonLd = serviceJsonLd(loc, service.slug, {
    name: serviceTitle(t, service.slug),
    description: serviceDescription(t, service.slug),
    faqs,
  });

  return (
    <SiteShell locale={loc}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        locale={loc}
        eyebrow={t("services.page.eyebrow")}
        title={t(`${key}.title`)}
        lead={t(`${key}.lead`)}
        photo={service.photo}
      />

      <section className="sec sec--light svc-intro">
        <div className="container intro__grid">
          <div>
            <p className="eyebrow" data-reveal>
              {t("services.page.nutshell")}
            </p>
            <p className="statement" data-reveal style={{ ["--d" as string]: "100ms" }}>
              {t(`${key}.statement`)}
            </p>
            <p data-reveal style={{ ["--d" as string]: "200ms" }} className="svc-intro__cta">
              <Link className="link-arrow" href="/#quote">
                {t("services.page.getEstimate")} <ArrowIcon width={18} height={18} />
              </Link>
            </p>
          </div>
          <div>
            <p className="eyebrow" data-reveal>
              {t("services.page.included")}
            </p>
            <ul className={`incl${features ? " incl--rich" : ""}`}>
              {features
                ? features.map(({ title, text }, i) => (
                    <li key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </li>
                  ))
                : includes.map((item, i) => (
                    <li key={item} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                      {item}
                    </li>
                  ))}
            </ul>
          </div>
        </div>
      </section>

      {sections && (
        <section className="sec sec--light svc-guide">
          <div className="container svc-guide__grid">
            {sections.map(({ title, text }, i) => (
              <article key={title} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
            {/* Route pages are English only, so the list is shown on the English airport page. */}
            {loc === "en" && service.slug === "airport-transfers" && (
              <article data-reveal>
                <h2>Popular taxi routes from Luton</h2>
                <ul>
                  {routes.map((r) => (
                    <li key={r.slug}>
                      <NextLink href={`/taxi/${r.slug}`}>Taxi from Luton to {r.short}</NextLink>
                    </li>
                  ))}
                </ul>
              </article>
            )}
            {loc === "en" && service.slug === "airport-transfers" && (
              <article data-reveal>
                <h2>Luton Airport taxi guides</h2>
                <ul>
                  <li>
                    <NextLink href="/blog/taxi-to-luton-airport-price">How much is a taxi to Luton Airport?</NextLink>
                  </li>
                  <li>
                    <NextLink href="/blog/luton-airport-hotels-taxi">Luton Airport hotels by taxi</NextLink>
                  </li>
                  <li>
                    <NextLink href="/blog/luton-airport-parking-vs-taxi">Luton Airport parking or a taxi?</NextLink>
                  </li>
                  <li>
                    <NextLink href="/blog/arriving-at-luton-airport-taxi-rank">Arriving at Luton Airport: finding your taxi</NextLink>
                  </li>
                </ul>
              </article>
            )}
          </div>
        </section>
      )}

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
            {faqs.map(({ q, a }, i) => (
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

      <section className="sec sec--light how">
        <div className="container">
          <p className="eyebrow" data-reveal>
            {t("services.page.howEyebrow")}
          </p>
          <ol className="how__steps">
            {steps.map((step, i) => (
              <li key={step.title} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
                <span className="steps__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Services locale={loc} exclude={service.slug} heading={false} />
    </SiteShell>
  );
}
