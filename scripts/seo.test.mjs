// Checks the built site (run `npm run build` first) for what search engines and AI crawlers read without
// JavaScript: page text, unique titles, canonical URLs, JSON-LD, store links, robots.txt and llms.txt.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const read = (path) => readFileSync(join(dist, path), "utf8");
const vercel = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));

const pages = [
  {
    path: "/axpo-fitness",
    title: "AxpoFit – AI Workout &amp; Meal Planner for iOS and Android",
    names: ["AxpoFit: Workout &amp; Meal Plan", "Axpo Fitness"],
    stores: ["/download-axpofit-app?store=ios", "/download-axpofit-app?store=android"],
    os: ["iOS", "Android"],
  },
  {
    path: "/expense-tracker-app",
    title: "AxpoMoney – Daily Expense Tracker &amp; Bill Splitter for iOS and Android",
    names: ["AxpoMoney: Daily Spend Tracker", "Axpo Money"],
    stores: ["https://apps.apple.com/app/id6759822547", "https://play.google.com/store/apps/details?id=com.axpo.expense"],
    os: ["iOS", "Android"],
  },
  {
    path: "/collagemagik",
    title: "Collage Magic (CollageMagik) – Photo &amp; Video Collage Maker for iPhone and iPad",
    names: ["Collage Magic: Photo &amp; Editor", "CollageMagik"],
    stores: ["https://apps.apple.com/app/id6832640005"],
    os: ["iOS"],
  },
];

const jsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

for (const page of pages) {
  test(`${page.path} is pre-rendered with its own metadata`, () => {
    const html = read(`${page.path}/index.html`);
    const head = html.slice(0, html.indexOf("</head>"));
    assert.equal((head.match(/<title>/g) ?? []).length, 1);
    assert.ok(head.includes(`<title>${page.title}</title>`), "title");
    assert.equal((head.match(/<meta name="description"/g) ?? []).length, 1, "one description");
    assert.ok(head.includes(`<link rel="canonical" href="https://www.axpocreation.com${page.path}" />`), "canonical");
    assert.ok(head.includes(`<meta property="og:url" content="https://www.axpocreation.com${page.path}" />`), "og:url");
    assert.doesNotMatch(head, /og-apps\.jpg/, "site-wide social image replaced");

    const body = html.slice(html.indexOf('<div id="root">'));
    assert.match(body, /<h1[\s>]/, "h1 in the HTML");
    for (const name of page.names) assert.ok(body.includes(name), `mentions ${name}`);
    for (const store of page.stores) assert.ok(body.includes(`href="${store}`), `links ${store}`);
  });

  test(`${page.path} has app and FAQ structured data that matches the page`, () => {
    const html = read(`${page.path}/index.html`);
    const data = jsonLd(html);
    const app = data.find((d) => d["@type"] === "MobileApplication");
    assert.ok(app, "MobileApplication");
    for (const os of page.os) assert.match(app.operatingSystem, new RegExp(os));
    if (!page.os.includes("Android")) assert.doesNotMatch(app.operatingSystem, /Android/);
    assert.equal(app.offers.price, "0");
    assert.equal(app.url, `https://www.axpocreation.com${page.path}`);

    const faq = data.find((d) => d["@type"] === "FAQPage");
    assert.ok(faq?.mainEntity.length >= 5, "FAQPage");
    for (const { name } of faq.mainEntity) {
      const visible = name.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      assert.ok(html.includes(visible) || html.includes(name), `FAQ question shown on the page: ${name}`);
    }
  });

  test(`${page.path} is served from its pre-rendered file`, () => {
    const index = vercel.rewrites.findIndex((r) => r.source === page.path);
    assert.ok(index >= 0);
    assert.equal(vercel.rewrites[index].destination, `${page.path}/index.html`);
    assert.ok(index < vercel.rewrites.findIndex((r) => r.source === "/(.*)"), "before the SPA fallback");
  });
}

test("titles and descriptions differ between app pages", () => {
  const heads = pages.map(({ path }) => read(`${path}/index.html`));
  const titles = heads.map((h) => h.match(/<title>(.*?)<\/title>/)[1]);
  const descriptions = heads.map((h) => h.match(/<meta name="description" content="(.*?)"/)[1]);
  assert.equal(new Set(titles).size, pages.length);
  assert.equal(new Set(descriptions).size, pages.length);
});

test("robots.txt and llms.txt are real files", () => {
  const robots = read("robots.txt");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Sitemap: https:\/\/www\.axpocreation\.com\/sitemap\.xml$/m);
  assert.doesNotMatch(robots, /<html/i);
  const llms = read("llms.txt");
  assert.match(llms, /^# Axpo Labs/);
  for (const name of ["AxpoFit: Workout & Meal Plan", "AxpoMoney: Daily Spend Tracker", "Collage Magic: Photo & Editor"]) {
    assert.ok(llms.includes(name), name);
  }
  assert.match(llms, /Not available on Android/);
});

test("the SPA shell keeps the site-wide metadata", () => {
  const html = read("index.html");
  assert.match(html, /<title>Axpo Labs \|/);
  assert.match(html, /<div id="root"><\/div>/);
  assert.ok(!existsSync(join(root, "dist-ssr")), "server build removed");
});

for (const page of pages) {
  test(`${page.path} links to six pre-rendered guides for the right app`, () => {
    const landing = read(`${page.path}/index.html`);
    const nav = landing.match(/<nav[^>]*aria-label="[^"]+ guides"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav);
    const paths = [...nav.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(paths).size, 6);
    for (const path of paths) {
      const url = "https://www.axpocreation.com" + path;
      const html = read(path + "/index.html");
      assert.ok(html.includes('rel="canonical" href="' + url + '"'));
      assert.ok(read("sitemap.xml").includes("<loc>" + url + "</loc>"));
      assert.ok(read("llms.txt").includes("(" + url + ")"));
      const rule = vercel.rewrites.find((r) => r.source === path || r.source === "/(.*)");
      assert.equal(rule?.destination, path + "/index.html");
      const [app, faq] = jsonLd(html);
      assert.equal(app.url, "https://www.axpocreation.com" + page.path);
      assert.equal(faq.mainEntity.length, 2);
      const body = html.split("</head>")[1];
      for (const item of faq.mainEntity) {
        assert.ok(body.includes(item.name));
        assert.ok(body.includes(item.acceptedAnswer.text));
      }
      for (const link of page.stores) assert.ok(body.includes('href="' + link + '"'));
      if (page.path === "/collagemagik") assert.doesNotMatch(body, /Google Play|play\.google\.com/);
    }
  });
}
