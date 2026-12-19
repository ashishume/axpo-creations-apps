// Writes full HTML for the app landing pages so search engines and AI crawlers that do not run JavaScript still get
// the page text, unique titles, canonical URLs and JSON-LD. Runs after `vite build` and the SSR build of
// src/entry-server.tsx (see the "build" script). vercel.json maps each clean URL to the file written here, and the
// browser hydrates the markup (src/main.tsx).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, headHtml, PRERENDERED_PAGES } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = readFileSync(join(dist, "index.html"), "utf8");

// Site-wide tags in index.html that each app page replaces with its own.
const SITE_TAGS = [
  /\s*<title>[\s\S]*?<\/title>/,
  /\s*<meta name="description"[^>]*>/,
  /\s*<meta property="og:[^"]+"[^>]*>/g,
  /\s*<meta name="twitter:[^"]+"[^>]*>/g,
];

export function pageHtml(page, appHtml) {
  let html = template;
  for (const pattern of SITE_TAGS) html = html.replace(pattern, "");
  if (!html.includes('<div id="root"></div>')) throw new Error("index.html has no empty #root");
  return html
    .replace("</head>", `    ${headHtml(page)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

for (const page of PRERENDERED_PAGES) {
  const appHtml = render(page.path);
  if (!appHtml.includes("<h1")) throw new Error(`${page.path} rendered without an <h1>`);
  const file = join(dist, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, pageHtml(page, appHtml));
  console.log(`prerendered ${page.path} -> ${file.slice(root.length + 1)} (${Math.round(appHtml.length / 1024)} KB of markup)`);
}

rmSync(ssrDir, { recursive: true, force: true });
