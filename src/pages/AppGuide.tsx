import WorkoutSamples from "./axpo-fitness/WorkoutSamples";
import { ArrowUpRight } from "lucide-react";
import { GuideLinks } from "@/components/seo/GuideLinks";
import { APPS } from "@/lib/constants";
import { APP_GUIDES, GUIDE_NAMES, SEO_PAGES } from "@/seo/apps";
import { useSeo } from "@/seo/useSeo";
import { useStoreLink, assistantSource } from "./axpo-fitness/useStoreLink";

type Guide = (typeof APP_GUIDES)[number];
const themes = {
  fitness: { hero: "bg-[#211b30]", accent: "bg-[#ceb2f8]", price: "Free with ads · Optional paid coaching" },
  money: { hero: "bg-[#073632]", accent: "bg-[#9de8ce]", price: "Free with ads · Optional Premium" },
  collage: { hero: "bg-[#24204d]", accent: "bg-[#ffcbaa]", price: "iPhone and iPad only · Free with ads · Optional Pro" },
};

function StoreButtons({ guide, ios, android }: { guide: Guide; ios: string | null; android?: string }) {
  function track(store: string) {
    const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
    gtag?.("event", "app_store_click", {
      app_name: GUIDE_NAMES[guide.app], store, ai_source: assistantSource() ?? "unidentified",
    });
  }

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {ios && <a className={"inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-slate-950 " + themes[guide.app].accent}
        href={ios} referrerPolicy="origin" onClick={() => track("ios")}>App Store <ArrowUpRight size={17} /></a>}
      {android && <a className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-3 font-semibold"
        href={android} referrerPolicy="origin" onClick={() => track("android")}>Google Play <ArrowUpRight size={17} /></a>}
    </div>
  );
}

function FitnessButtons({ guide }: { guide: Guide }) {
  const ios = useStoreLink("ios");
  const android = useStoreLink("android");
  return <StoreButtons guide={guide} ios={ios} android={android} />;
}

export default function AppGuide({ guide }: { guide: Guide }) {
  useSeo(guide.seo);
  const { app } = guide;
  const product = SEO_PAGES[app];
  const theme = themes[app];
  return (
    <main className="min-h-screen bg-stone-50 text-slate-950">
      <header className={theme.hero + " text-white"}>
        <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
          <a href={product.path} className="font-semibold hover:underline">← {GUIDE_NAMES[app]}</a>
          <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-6xl">{guide.question}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/85">{guide.answer}</p>
          {app === "fitness" ? <FitnessButtons guide={guide} /> :
            app === "money" ? <StoreButtons guide={guide} ios={APPS.tracker.iosUrl} android={APPS.tracker.androidUrl} /> :
              <StoreButtons guide={guide} ios={APPS.collagemagik.iosUrl} />}
          <p className="mt-4 text-sm text-white/80">{theme.price}</p>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="text-2xl font-semibold tracking-tight">{guide.heading}</h2>
        <p className="mt-3 text-lg leading-relaxed">{guide.example}</p>
        <h2 className="mt-9 text-2xl font-semibold tracking-tight">{guide.followUp}</h2>
        <p className="mt-3 text-lg leading-relaxed">{guide.detail}</p>
        <a className="mt-8 inline-block font-semibold underline underline-offset-4" href={product.path}>Explore {GUIDE_NAMES[app]} →</a>
      </article>
      {["/free-workout-planner", "/workout-app-without-subscription"].includes(guide.path) && <WorkoutSamples />}
      <GuideLinks app={app} current={guide.path} />
    </main>
  );
}
