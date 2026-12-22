import { useEffect, useState } from "react";
import { APPS } from "@/lib/constants";

const assistants = ["chatgpt.com", "claude.ai", "perplexity.ai", "gemini.google.com", "copilot.microsoft.com"];

export function assistantSource() {
  const source = new URLSearchParams(window.location.search).get("utm_source")?.toLowerCase();
  const host = document.referrer ? new URL(document.referrer).hostname : "";
  return assistants.find((domain) => source ? source === domain : host === domain || host.endsWith("." + domain));
}

/**
 * Goes through the store link so the click is counted, keeping the ad's gclid and utm parameters. The pre-rendered
 * HTML has the plain link; the page's own query string is added once it runs in the browser.
 */
export function useStoreLink(store: "ios" | "android") {
  const [href, setHref] = useState(`${APPS.fitness.downloadUrl}?store=${store}`);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Keep explicit campaign attribution. Only forward a known domain, never the referring URL.
    const source = assistantSource();
    if (source && !params.has("utm_source") && !params.has("gclid")) params.set("utm_source", source);
    params.set("store", store);
    setHref(`${APPS.fitness.downloadUrl}?${params}`);
  }, [store]);
  return href;
}
