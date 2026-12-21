/**
 * App names and URLs used across the landing page.
 */
export const APPS = {
  tracker: {
    name: "Axpo Money",
    /** App Store listing "AxpoMoney: Daily Spend Tracker" (formerly Axpo Expense Manager). */
    iosUrl: "https://apps.apple.com/app/id6759822547",
    androidUrl: "https://play.google.com/store/apps/details?id=com.axpo.expense",
  },
  fitness: {
    name: "Axpo Fitness",
    iosUrl: "https://apps.apple.com/app/id6822320198",
    androidUrl: "https://play.google.com/store/apps/details?id=com.axpo.fitness",
    siteUrl: "/axpo-fitness",
    /** Device-aware store link with Google Ads conversions (public/download-axpofit-app). */
    downloadUrl: "/download-axpofit-app",
  },
  collagemagik: {
    name: "CollageMagik",
    /** App Store listing "Collage Magic: Photo & Editor" (bundle com.axpo.collagemagik). */
    iosUrl: "https://apps.apple.com/app/id6832640005" as string | null,
    siteUrl: "/collagemagik",
  },
} as const;

/** Public contact email. */
export const CONTACT_EMAIL = "axpolabs@gmail.com";

/** Backend API base URL for Axpo Money account deletion requests. Set VITE_API_URL in .env. */
export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "") || "";
