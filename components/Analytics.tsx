"use client";

import { useEffect } from "react";
import { contactEventFor } from "@/lib/analytics";
import { CONSENT_CHANGED, analyticsAllowed } from "@/lib/consent";

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag } & Record<string, unknown>;

/** Deletes Google's cookies (_ga, _ga_XXXX …) when a visitor turns analytics off. */
function clearGoogleCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.trim().split("=")[0])
    .filter((n) => n === "_ga" || n === "_gid" || n.startsWith("_ga_") || n.startsWith("_gat"));
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", `; Domain=${host}`, ...(parts.length > 2 ? [`; Domain=.${parts.slice(-2).join(".")}`] : [`; Domain=.${host}`])];
  for (const name of names) for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
}

const INTERNAL_KEY = "lct_internal_traffic";

/**
 * Staff can stop their own visits counting in Google Analytics by opening any page once with
 * `?internal=1` (undo with `?internal=0`). The browser remembers it, and every hit is then sent with
 * traffic_type=internal, which the property's "Internal Traffic" data filter excludes.
 */
function isInternalVisitor(): boolean {
  try {
    const flag = new URLSearchParams(window.location.search).get("internal");
    if (flag === "1") window.localStorage.setItem(INTERNAL_KEY, "1");
    if (flag === "0") window.localStorage.removeItem(INTERNAL_KEY);
    return window.localStorage.getItem(INTERNAL_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Google Analytics 4. Nothing is loaded, and no cookie is set, until the visitor accepts analytics
 * cookies in the banner. Turning analytics off again stops tracking and removes Google's cookies.
 * Page views (including moving between pages) come from GA4's built-in measurement; this adds
 * events for taps on call, WhatsApp, email and quote links so bookings can be counted.
 */
export function Analytics({ id }: { id: string }) {
  useEffect(() => {
    const w = window as unknown as AnalyticsWindow;
    const disableFlag = `ga-disable-${id}`;
    let started = false;

    const start = () => {
      w[disableFlag] = false;
      if (started) {
        w.gtag?.("consent", "update", { analytics_storage: "granted" });
        return;
      }
      started = true;
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() {
        // Google's tag needs the real `arguments` object, not an array.
        // eslint-disable-next-line prefer-rest-params
        (w.dataLayer as unknown[]).push(arguments);
      };
      // Google Consent Mode v2 ("basic" mode): the tag only ever loads after the visitor has accepted
      // analytics, so analytics storage is granted. The site never asks about advertising, so every
      // ad signal stays denied and nothing is shared with Google Ads.
      w.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      w.gtag("js", new Date());
      w.gtag("config", id, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        ...(isInternalVisitor() ? { traffic_type: "internal" } : {}),
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(script);
    };

    const stop = () => {
      w[disableFlag] = true;
      if (started) w.gtag?.("consent", "update", { analytics_storage: "denied" });
      clearGoogleCookies();
    };

    const apply = () => (analyticsAllowed() ? start() : stop());

    const onClick = (event: MouseEvent) => {
      if (!analyticsAllowed() || !w.gtag) return;
      const link = (event.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      const name = href ? contactEventFor(href) : "";
      if (name) w.gtag("event", name, { link_url: href });
    };

    apply();
    window.addEventListener(CONSENT_CHANGED, apply);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, apply);
      document.removeEventListener("click", onClick);
    };
  }, [id]);

  return null;
}
