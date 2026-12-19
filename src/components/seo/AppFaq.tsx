import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/seo/apps";
import { cn } from "@/lib/utils";

type AppFaqProps = {
  id: string;
  title: string;
  intro?: string;
  items: FaqItem[];
  className?: string;
  /** Card colours for the page's theme. */
  itemClassName?: string;
  mutedClassName?: string;
};

/**
 * Visible questions and answers. They match the page's FAQPage JSON-LD (src/seo/apps.ts), as Google requires, and
 * every answer stays in the HTML while collapsed so crawlers and AI tools can read it.
 */
export function AppFaq({ id, title, intro, items, className, itemClassName, mutedClassName }: AppFaqProps) {
  return (
    <section aria-labelledby={id} className={cn("py-20", className)}>
      <div className="mx-auto max-w-3xl px-6">
        <h2 id={id} className="text-center text-3xl font-bold tracking-tight">{title}</h2>
        {intro && <p className={cn("mx-auto mt-4 max-w-2xl text-center leading-7", mutedClassName)}>{intro}</p>}
        <div className="mt-10 space-y-3">
          {items.map(({ question, answer }) => (
            <details key={question} className={cn("group rounded-2xl border p-5 [&_summary::-webkit-details-marker]:hidden", itemClassName)}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold">
                <h3 className="text-base">{question}</h3>
                <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className={cn("mt-3 text-sm leading-7", mutedClassName)}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
