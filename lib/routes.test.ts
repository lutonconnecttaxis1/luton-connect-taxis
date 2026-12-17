import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { siteConfig } from "../config/site";
import { airportFees } from "../config/airport-fees";
import { pricingConfig } from "../config/pricing";
import { routes } from "../content/routes";
import { dayFare, routeFacts } from "./route-seo";

const SUFFIX = ` | ${siteConfig.name}`.length;

describe("route pages", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = routes.map((r) => r.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("have search titles and descriptions that fit in search results", () => {
    for (const r of routes) {
      assert.ok(r.seoTitle.length + SUFFIX <= 65, `${r.slug}: title too long`);
      assert.ok(r.description.length >= 110 && r.description.length <= 160, `${r.slug}: description is ${r.description.length}`);
    }
  });

  it("have real content: at least three sections and two FAQs", () => {
    for (const r of routes) {
      assert.ok(r.sections.length >= 3, r.slug);
      assert.ok(r.faqs.length >= 2, r.slug);
    }
  });

  it("point at airports that exist in the fee table", () => {
    for (const r of routes.filter((x) => x.airportFeeId)) {
      assert.ok(airportFees.some((f) => f.id === r.airportFeeId), `${r.slug}: unknown airport ${r.airportFeeId}`);
    }
  });

  it("work out the typical fare from the day rate", () => {
    assert.equal(dayFare(10), Math.round(pricingConfig.day.base + pricingConfig.day.perMile * 10));
    for (const r of routes) assert.ok(routeFacts(r).some((f) => f.text.includes(`£${dayFare(r.miles)}`)), r.slug);
  });
});
