import { SITE_CONFIG } from "@/lib/constants";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type CookieChoice = "accepted" | "rejected";

const CHOICE_KEY = "kpr_cookie_choice";
export const OPEN_COOKIE_SETTINGS = "kpr:open-cookie-settings";

export function readCookieChoice(): CookieChoice | null {
  try {
    const saved = localStorage.getItem(CHOICE_KEY);
    return saved === "accepted" || saved === "rejected" ? saved : null;
  } catch {
    return null;
  }
}

export function saveCookieChoice(choice: CookieChoice) {
  try {
    localStorage.setItem(CHOICE_KEY, choice);
  } catch {
    // Storage may be blocked. The choice then lasts until the page is closed.
  }
}

/** Loads Google's tag. Call it only after the visitor has accepted cookies. */
export function startAnalytics() {
  const id = SITE_CONFIG.gaMeasurementId;
  if (!id) return;

  if (window.gtag) {
    setAnalyticsDisabled(false);
    window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted" });
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // Google's tag expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "granted",
    ad_user_data: "granted",
    // Used to measure ads, not to follow visitors with them.
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}

/** Stops measuring and removes the cookies Google's tag has set. */
export function stopAnalytics() {
  setAnalyticsDisabled(true);
  window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied" });

  const rootDomain = window.location.hostname.split(".").slice(-2).join(".");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^(_ga|_gcl)/.test(name)) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${rootDomain}`;
  }
}

function setAnalyticsDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${SITE_CONFIG.gaMeasurementId}`] = disabled;
}

/** Counts a contact action. Never pass names, phone numbers or messages. */
export function trackEvent(name: "click_phone" | "click_line" | "generate_lead") {
  window.gtag?.("event", name);
}
