import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;

// The app landing pages are pre-rendered at build time (scripts/prerender.mjs); every other route starts empty.
if (root.hasChildNodes()) {
  hydrateRoot(root, <App prerendered />);
} else {
  createRoot(root).render(<App />);
}
