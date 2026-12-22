import { ArrowUpRight } from "lucide-react";
import { APP_GUIDES, GUIDE_NAMES } from "@/seo/apps";

export function GuideLinks({ app, current }: { app: keyof typeof GUIDE_NAMES; current?: string }) {
  return (
    <nav className="mx-auto max-w-5xl px-6 py-12" aria-label={GUIDE_NAMES[app] + " guides"}>
      <h2 className="text-2xl font-semibold tracking-tight">{current ? "More " : ""}{GUIDE_NAMES[app]} guides</h2>
      <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
        {APP_GUIDES.filter((guide) => guide.app === app && guide.path !== current).map(({ path, label }) => (
          <li key={path}>
            <a className="flex items-center justify-between gap-4 border-b border-current/15 py-4 font-medium hover:opacity-75" href={path}>
              {label}<ArrowUpRight size={18} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
