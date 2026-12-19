import { SITE_DEFAULTS, SITE_ORIGIN, type SeoPage } from "./apps";

type MetaTag = { attr: "name" | "property"; key: string; content: string };

/** Every meta tag an app page sets. index.html carries the site-wide values of the ones listed in SITE_META. */
export function metaTags(page: SeoPage): MetaTag[] {
  const url = `${SITE_ORIGIN}${page.path}`;
  return [
    { attr: "name", key: "description", content: page.description },
    { attr: "name", key: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { attr: "property", key: "og:type", content: "website" },
    { attr: "property", key: "og:site_name", content: "Axpo Labs" },
    { attr: "property", key: "og:title", content: page.title },
    { attr: "property", key: "og:description", content: page.description },
    { attr: "property", key: "og:url", content: url },
    { attr: "property", key: "og:image", content: page.image },
    { attr: "property", key: "og:image:alt", content: page.imageAlt },
    { attr: "name", key: "twitter:card", content: "summary" },
    { attr: "name", key: "twitter:title", content: page.title },
    { attr: "name", key: "twitter:description", content: page.description },
    { attr: "name", key: "twitter:image", content: page.image },
  ];
}

/** Site-wide values from index.html, restored when an app page unmounts. Tags not listed here are removed. */
export const SITE_META: Record<string, string> = {
  description: SITE_DEFAULTS.description,
  "og:type": "website",
  "og:title": SITE_DEFAULTS.title,
  "og:description": SITE_DEFAULTS.socialDescription,
  "og:image": SITE_DEFAULTS.image,
  "twitter:card": "summary_large_image",
  "twitter:title": SITE_DEFAULTS.title,
  "twitter:description": SITE_DEFAULTS.socialDescription,
  "twitter:image": SITE_DEFAULTS.image,
};

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Keeps JSON-LD from closing its own <script> element. */
export const jsonLdText = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Head markup for the pre-rendered page (scripts/prerender.mjs). */
export function headHtml(page: SeoPage): string {
  const url = `${SITE_ORIGIN}${page.path}`;
  return [
    `<title>${escapeAttr(page.title)}</title>`,
    ...metaTags(page).map(({ attr, key, content }) => `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`),
    `<link rel="canonical" href="${url}" />`,
    ...page.jsonLd.map((data) => `<script type="application/ld+json" data-seo="jsonld">${jsonLdText(data)}</script>`),
  ].join("\n    ");
}
