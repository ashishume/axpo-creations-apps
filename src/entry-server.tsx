/** Server entry used only at build time by scripts/prerender.mjs. */
import { renderToString } from "react-dom/server";
import App from "./App";

export { PRERENDERED_PAGES } from "./seo/apps";
export { headHtml } from "./seo/head";

export function render(path: string) {
  return renderToString(<App ssrPath={path} prerendered />);
}
