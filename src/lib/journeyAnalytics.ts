// Use the Axpo web stream only on the public site. Preview builds can opt in
// with a separate test stream.
const measurementId =
  import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ??
  (typeof window !== "undefined" &&
  ["www.axpocreation.com", "axpocreation.com"].includes(window.location.hostname)
    ? "G-3P6QP7NJQ7"
    : undefined);
let initialized = false;

type GoogleWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function initJourneyAnalytics() {
  if (initialized || !measurementId || !/^G-[A-Z0-9]+$/.test(measurementId))
    return;
  const google = window as GoogleWindow;
  initialized = true;
  google.dataLayer ??= [];
  if (!google.gtag) {
    google.gtag = function () {
      google.dataLayer!.push(arguments);
    };
    google.gtag("js", new Date());
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(script);
  }

  // Keep arbitrary query strings and section fragments out of the page URL.
  const params = new URLSearchParams(location.search);
  const card =
    params.get("utm_source") === "card" &&
    params.get("utm_medium") === "qr" &&
    params.get("utm_campaign") === "traffic";
  google.gtag("config", measurementId, {
    page_location: location.origin + "/journey",
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(card && {
      campaign_source: "card",
      campaign_medium: "qr",
      campaign_name: "traffic",
    }),
  });
  if (card) trackJourney("qr_landing");
}

export function trackJourney(
  event: "qr_landing" | "journey_start" | "app_store_click" | "contact_click",
  details: Record<string, string> = {},
) {
  if (!initialized) return;
  (window as GoogleWindow).gtag?.("event", event, {
    send_to: measurementId,
    ...details,
  });
}
