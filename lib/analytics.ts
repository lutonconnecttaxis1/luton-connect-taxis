/** Name of the event for a click on a call, WhatsApp, email or quote link – or "" for any other link. */
export function contactEventFor(href: string): string {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(href)) return "whatsapp_click";
  if (href.includes("#quote")) return "quote_click";
  return "";
}

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/**
 * Sends one Google Analytics event. Does nothing until the visitor has accepted analytics cookies,
 * because components/Analytics.tsx only defines window.gtag after consent (and switches it off again
 * if consent is withdrawn).
 */
export function trackEvent(name: string, params: Record<string, string | number> = {}): void {
  if (typeof window === "undefined") return;
  const gtag = (window as GtagWindow).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}
