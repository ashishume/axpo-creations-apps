/**
 * Search and AI metadata for the three app landing pages.
 *
 * One source for the pre-rendered HTML (scripts/prerender.mjs writes these tags into the static page at build time)
 * and for the tags the page sets when someone reaches it by client-side navigation (useSeo).
 *
 * Store names differ from the working names: always mention both so people searching either one find the page.
 */
import { guides } from "./guides";
import { APPS } from "@/lib/constants";

export const SITE_ORIGIN = "https://www.axpocreation.com";
export const PUBLISHER = {
  "@type": "Organization",
  name: "Axpo Labs",
  alternateName: "Axpo Creations",
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/axpo-labs-favicon.png`,
  email: "axpolabs@gmail.com",
} as const;

/** Values in index.html; useSeo puts these back when an app page unmounts. */
export const SITE_DEFAULTS = {
  title: "Axpo Labs | Axpo Money, Axpo Fitness & CollageMagik",
  description:
    "Axpo Labs builds simple, thoughtful mobile apps: Axpo Money for expenses, shared bills and lending records, Axpo Fitness for AI workout and meal plans, and CollageMagik for photo and video collages.",
  socialDescription:
    "Axpo Money for expenses and shared bills, Axpo Fitness for workouts and meals, and CollageMagik for photo and video collages. Mobile apps by Axpo Labs.",
  image: `${SITE_ORIGIN}/og-apps.jpg`,
} as const;

export type FaqItem = { question: string; answer: string };

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  faq: FaqItem[];
  jsonLd: Record<string, unknown>[];
};

function faqPage(url: string, faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

const FREE_OFFER = { "@type": "Offer", price: "0", priceCurrency: "USD", category: "free" };

// ---------------------------------------------------------------------------------------------------------------
// AxpoFit (working name Axpo Fitness): iOS and Android.

const FITNESS_URL = `${SITE_ORIGIN}/axpo-fitness`;
const FITNESS_IOS_URL = "https://apps.apple.com/us/app/axpofit-workout-meal-plan/id6822320198";

export const FITNESS_FAQ: FaqItem[] = [
  {
    question: "What is AxpoFit?",
    answer:
      "AxpoFit: Workout & Meal Plan (also called Axpo Fitness) is a free workout and meal planner for iPhone and Android by Axpo Labs. It builds a weekly AI workout plan around your goal, experience and the days you can train, suggests meals, estimates the nutrition of a photo of your plate and answers questions through its Axpo AI coach.",
  },
  {
    question: "Is AxpoFit available on iPhone and Android?",
    answer:
      "Yes. AxpoFit is on the App Store for iPhone (iOS 17 or later) and on Google Play for Android phones (Android 9 or later). Sign in with Apple or Google and your plan, meals and progress stay in sync.",
  },
  {
    question: "Is AxpoFit free?",
    answer:
      "Yes. AxpoFit is free to download and use, and it shows ads. Coaching from independent fitness and nutrition experts is an optional in-app purchase.",
  },
  {
    question: "Can AxpoFit plan my meals and count calories?",
    answer:
      "Yes. AxpoFit sets daily calorie and macro targets from your body metrics and goal, suggests breakfast, lunch and dinner ideas, and estimates calories, protein, carbs, fat, fibre, sugar and sodium when you snap a photo of your plate or type what you ate. The numbers are estimates.",
  },
  {
    question: "Can I train at home with AxpoFit?",
    answer:
      "Yes. Plans work for home or gym training. You can search more than 140 exercises with step-by-step instructions, watch demo videos for many of them and follow guided sessions with rest timers.",
  },
  {
    question: "Does AxpoFit work with Apple Health or Health Connect?",
    answer:
      "Optionally. With your permission AxpoFit reads activity and health data such as steps, active energy and sleep from Apple Health on iPhone or Health Connect on Android to show your daily summary. You can turn it off at any time.",
  },
  {
    question: "Is AxpoFit medical advice?",
    answer:
      "No. AxpoFit gives general fitness and nutrition guidance, not medical advice. Talk to a doctor before starting a new exercise or diet programme.",
  },
];

const fitness: SeoPage = {
  path: "/axpo-fitness",
  title: "AxpoFit – AI Workout & Meal Planner for iOS and Android",
  description:
    "AxpoFit (Axpo Fitness) is a free AI workout and meal planner for iPhone and Android: weekly workout plans for home or gym, meal ideas, photo calorie tracking and an AI fitness coach.",
  image: `${SITE_ORIGIN}/axpo-fitness-icon.png`,
  imageAlt: "AxpoFit app icon",
  faq: FITNESS_FAQ,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "AxpoFit: Workout & Meal Plan",
      alternateName: ["AxpoFit", "Axpo Fitness", "AxpoFitness"],
      description:
        "Free AI workout and meal planner for iPhone and Android. Weekly workout plans for home or gym, meal ideas and calorie targets, photo food logging, guided workouts with exercise demos, an AI coach and optional cycle tracking.",
      url: FITNESS_URL,
      image: `${SITE_ORIGIN}/axpo-fitness-icon.png`,
      applicationCategory: "HealthApplication",
      applicationSubCategory: "Health & Fitness",
      operatingSystem: "iOS 17.0 or later, Android 9 or later",
      installUrl: [FITNESS_IOS_URL, APPS.fitness.androidUrl],
      downloadUrl: `${SITE_ORIGIN}${APPS.fitness.downloadUrl}`,
      sameAs: [FITNESS_IOS_URL, APPS.fitness.androidUrl],
      offers: FREE_OFFER,
      publisher: PUBLISHER,
      author: PUBLISHER,
    },
    faqPage(FITNESS_URL, FITNESS_FAQ),
  ],
};

// ---------------------------------------------------------------------------------------------------------------
// AxpoMoney (working name Axpo Money; first listed as Axpo Expense Manager): iOS and Android.

const MONEY_URL = `${SITE_ORIGIN}/expense-tracker-app`;
const MONEY_IOS_URL = "https://apps.apple.com/us/app/axpomoney-daily-spend-tracker/id6759822547";

export const MONEY_FAQ: FaqItem[] = [
  {
    question: "What is AxpoMoney?",
    answer:
      "AxpoMoney: Daily Spend Tracker (also called Axpo Money, and formerly Axpo Expense Manager) is a free expense tracker and bill splitter for iPhone and Android by Axpo Labs. It tracks daily spending, fixed costs and investments, splits shared bills with friends and family, and keeps lend and borrow records.",
  },
  {
    question: "Is AxpoMoney available on iPhone and Android?",
    answer:
      "Yes. AxpoMoney is on the App Store for iPhone and iPad (iOS 16.4 or later) and on Google Play for Android. Your records sync across your devices.",
  },
  {
    question: "Is AxpoMoney free?",
    answer:
      "Yes. Every finance feature is free. Optional AxpoMoney Premium removes ads and gives unlimited voice entries (the free plan includes 3 a day), as a monthly, yearly or one-time lifetime purchase.",
  },
  {
    question: "Can AxpoMoney split bills with friends?",
    answer:
      "Yes. Create a group for a trip, roommates or any shared plan, add who paid and who shares each expense, and AxpoMoney works out who owes whom and records settle-ups. Friends join with an invite link.",
  },
  {
    question: "How do I add expenses quickly?",
    answer:
      "Type an amount and category, say it by voice (for example \"$5 coffee\"), scan a receipt, or share a receipt or payment screenshot to AxpoMoney from another app.",
  },
  {
    question: "Can I track money I lent or borrowed?",
    answer:
      "Yes. The Lend section records money lent or borrowed person by person, with notes, and lets you mark loans as partly or fully repaid.",
  },
  {
    question: "Can I export my expenses?",
    answer: "Yes. You can export your expenses to a CSV file at any time.",
  },
];

const money: SeoPage = {
  path: "/expense-tracker-app",
  title: "AxpoMoney – Daily Expense Tracker & Bill Splitter for iOS and Android",
  description:
    "AxpoMoney (Axpo Money) is a free daily expense tracker, budget planner and bill splitter for iPhone and Android: log spending by voice or receipt, split group costs and track money you lend.",
  image: `${SITE_ORIGIN}/axpo-logo.png`,
  imageAlt: "AxpoMoney app logo",
  faq: MONEY_FAQ,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "AxpoMoney: Daily Spend Tracker",
      alternateName: ["AxpoMoney", "Axpo Money", "Axpo Expense Manager"],
      description:
        "Free expense tracker, budget planner and bill splitter for iPhone and Android. Track daily spending, fixed costs and investments, split group expenses, share a family ledger and keep lend and borrow records.",
      url: MONEY_URL,
      image: `${SITE_ORIGIN}/axpo-logo.png`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "iOS 16.4 or later, Android 7.0 or later",
      installUrl: [MONEY_IOS_URL, APPS.tracker.androidUrl],
      downloadUrl: `${SITE_ORIGIN}/axpo`,
      sameAs: [MONEY_IOS_URL, APPS.tracker.androidUrl],
      offers: FREE_OFFER,
      publisher: PUBLISHER,
      author: PUBLISHER,
    },
    faqPage(MONEY_URL, MONEY_FAQ),
  ],
};

// ---------------------------------------------------------------------------------------------------------------
// Collage Magic (working name CollageMagik): iPhone and iPad only.

const COLLAGE_URL = `${SITE_ORIGIN}/collagemagik`;
const COLLAGE_IOS_URL = "https://apps.apple.com/us/app/collage-magic-photo-editor/id6832640005";

export const COLLAGE_FAQ: FaqItem[] = [
  {
    question: "What is Collage Magic?",
    answer:
      "Collage Magic: Photo & Editor (also called CollageMagik) is a free photo and video collage maker for iPhone and iPad by Axpo Labs. It puts up to 9 photos and 2 playing videos in one collage, or builds a swipeable carousel of 2 to 10 slides whose photos run across the edges between slides.",
  },
  {
    question: "Is Collage Magic on Android?",
    answer:
      "No. Collage Magic is only available on the App Store for iPhone and iPad, and it needs iOS 26 or later. There is no Android version.",
  },
  {
    question: "Is Collage Magic free?",
    answer:
      "Yes. Collage Magic is free to download and use, and it shows ads. Collage Magic Pro removes all ads, as a monthly or yearly subscription (the yearly plan starts with a 1-week free trial for new subscribers) or a one-time lifetime purchase.",
  },
  {
    question: "Can I put videos in a collage?",
    answer:
      "Yes. Up to 2 of the pictures in a collage can be videos that play inside their cells. You can trim, split, delay, loop or mute each clip on its own timeline and add your own music from the Files app.",
  },
  {
    question: "What sizes and formats can I export?",
    answer:
      "Choose Story (9:16), Post (4:5) or Square. Export an H.264 MP4 at 1080 × 1920, or 2160 × 3840 on iPhones that support it, or a PNG still, then share it or save it to Photos.",
  },
  {
    question: "Does Collage Magic upload my photos?",
    answer:
      "No. There is no account or sign-in. Your photos, videos and music are processed on your device and never uploaded.",
  },
];

const collage: SeoPage = {
  path: "/collagemagik",
  title: "Collage Magic (CollageMagik) – Photo & Video Collage Maker for iPhone and iPad",
  description:
    "Collage Magic (CollageMagik) is a free photo and video collage maker for iPhone and iPad: 35 layouts, videos that play inside the collage, seamless carousels, your own music and 4K export. No account needed.",
  image: `${SITE_ORIGIN}/collagemagik/apple-touch-icon.png`,
  imageAlt: "Collage Magic app icon",
  faq: COLLAGE_FAQ,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "Collage Magic: Photo & Editor",
      alternateName: ["Collage Magic", "CollageMagik", "Collage Maker & Editor"],
      description:
        "Free photo and video collage maker for iPhone and iPad. Up to 9 photos and 2 videos in one collage, seamless carousels of up to 10 slides, 35 layouts, trimming, your own music and high-quality MP4 or PNG export. Processed on device, no account.",
      url: COLLAGE_URL,
      image: `${SITE_ORIGIN}/collagemagik/apple-touch-icon.png`,
      applicationCategory: "MultimediaApplication",
      applicationSubCategory: "Photo & Video",
      operatingSystem: "iOS 26.0 or later (iPhone and iPad)",
      installUrl: COLLAGE_IOS_URL,
      downloadUrl: COLLAGE_IOS_URL,
      sameAs: [COLLAGE_IOS_URL],
      offers: FREE_OFFER,
      publisher: PUBLISHER,
      author: PUBLISHER,
    },
    faqPage(COLLAGE_URL, COLLAGE_FAQ),
  ],
};

export const SEO_PAGES = { fitness, money, collage } as const;

export const GUIDE_NAMES = { fitness: "AxpoFit", money: "AxpoMoney", collage: "Collage Magic" };

export const APP_GUIDES = guides.map((guide) => {
  const app = SEO_PAGES[guide.app];
  const faq = [
    { question: guide.question, answer: guide.answer },
    { question: guide.followUp, answer: guide.detail },
  ];
  const seo: SeoPage = {
    ...app,
    path: guide.path,
    title: guide.label + " | " + GUIDE_NAMES[guide.app],
    description: guide.answer,
    faq,
    jsonLd: [app.jsonLd[0], faqPage(SITE_ORIGIN + guide.path, faq)],
  };
  return { ...guide, seo };
});

export const journey: SeoPage = {
  path: "/journey",
  title: "Ashish Debnath | My journey at Axpo Labs",
  description: "From studying electronics in Chandigarh to building AI agents in Bengaluru. Follow Ashish Debnath’s journey and explore AxpoFit, AxpoMoney and Collage Magic.",
  image: SITE_ORIGIN + "/journey.webp",
  imageAlt: "A traveler on a winding road under a full moon",
  faq: [],
  jsonLd: [{
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ashish Debnath",
    url: SITE_ORIGIN + "/journey",
    sameAs: ["https://www.linkedin.com/in/ashishume/", "https://github.com/ashishume"],
  }],
};

/** Routes written to dist/<route>/index.html at build time. */
export const PRERENDERED_PAGES: SeoPage[] = [fitness, money, collage, journey, ...APP_GUIDES.map(({ seo }) => seo)];
