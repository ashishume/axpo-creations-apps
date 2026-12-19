import { useEffect } from "react";
import { SITE_DEFAULTS, SITE_ORIGIN, type SeoPage } from "./apps";
import { SITE_META, jsonLdText, metaTags } from "./head";

/**
 * Sets an app page's title, meta tags, canonical URL and JSON-LD, and puts the site-wide values from index.html back
 * when the page unmounts. A pre-rendered page already has the same tags in its HTML; this keeps them right after
 * client-side navigation.
 */
export function useSeo(page: SeoPage) {
  useEffect(() => {
    const head = document.head;
    document.title = page.title;

    for (const { attr, key, content } of metaTags(page)) {
      let tag = head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    }

    let canonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      head.appendChild(canonical);
    }
    canonical.href = `${SITE_ORIGIN}${page.path}`;

    head.querySelectorAll('script[data-seo="jsonld"]').forEach((script) => script.remove());
    for (const data of page.jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seo = "jsonld";
      script.text = jsonLdText(data);
      head.appendChild(script);
    }

    return () => {
      document.title = SITE_DEFAULTS.title;
      for (const { attr, key } of metaTags(page)) {
        const tag = head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
        if (!tag) continue;
        if (key in SITE_META) tag.setAttribute("content", SITE_META[key]);
        else tag.remove();
      }
      head.querySelector('link[rel="canonical"]')?.remove();
      head.querySelectorAll('script[data-seo="jsonld"]').forEach((script) => script.remove());
    };
  }, [page]);
}
