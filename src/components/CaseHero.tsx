import type { ComponentProps, ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { MetricWithContext } from "@/components/ui/MetricWithContext";
import { TagList } from "@/components/ui/Tag";
import type { MiniCase } from "@/content/mini-case";
import type { EvidenceItem, Locale } from "@/content/site";

type CaseHeroProps = {
  locale: Locale;
  href: ComponentProps<typeof SiteHeader>["href"];
  pathSegments: [string, string];
  name: string;
  kicker: string;
  lead: ReactNode;
  tldr: MiniCase["tldr"];
  evidence: EvidenceItem[];
  stack: string[];
};

/** Cabecera del sitio y apertura de un caso; la comparten los cuatro. */
export function CaseHeader({ locale, href, pathSegments }: Pick<CaseHeroProps, "locale" | "href" | "pathSegments">) {
  return (
    <SiteHeader locale={locale} href={href} back>
      <p className="ml-auto hidden font-mono text-code text-muted md:block">/{pathSegments.join("/")}</p>
    </SiteHeader>
  );
}

export function CaseHero({ name, kicker, lead, tldr, evidence, stack }: Omit<CaseHeroProps, "locale" | "href" | "pathSegments">) {
  return (
    <header className="-mt-14 bg-[radial-gradient(420px_380px_at_88%_32%,var(--glow)_0,transparent_100%)] pt-24 md:-mt-20 md:bg-[radial-gradient(900px_560px_at_88%_32%,var(--glow)_0,transparent_100%)] xl:pt-38">
      <div className="page">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
          <div className="min-w-0">
            <p className="text-body-small text-muted">{kicker}</p>
            <h1 className="mt-4 w-fit text-gradient font-display text-h1-case font-bold xl:mt-6">{name}</h1>
            <p className="mt-4 max-w-[60ch] text-lead-lg">{lead}</p>
          </div>
          <div className="min-w-0">
            <p className="text-body-small text-muted">{tldr.resultTerm}</p>
            {evidence.map((e) => (
              <MetricWithContext key={e.value} value={e.value} context={e.source} size="case" className="mt-6" />
            ))}
          </div>
        </div>
        <section aria-label={tldr.heading} className="mt-10 xl:mt-16">
          <dl className="grid gap-x-10 lg:grid-cols-3">
            {tldr.rows.map((row) => (
              <div key={row.term} className="border-t border-rule py-5">
                <dt className="text-body-small font-semibold">{row.term}</dt>
                <dd className="mt-2 max-w-[66ch] text-caption text-muted">{row.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <TagList items={stack} className="mt-3" />
      </div>
    </header>
  );
}
