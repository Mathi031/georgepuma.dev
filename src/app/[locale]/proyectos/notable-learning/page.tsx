import type { Metadata } from "next";
import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import { CaseHeader, CaseHero } from "@/components/CaseHero";
import { GradientFrame } from "@/components/GradientFrame";
import { CaseRows } from "@/components/MiniCase";
import { SiteFooter } from "@/components/SiteFooter";
import { PipelineFigure } from "@/components/figures/PipelineFigure";
import { SchemaFigure } from "@/components/figures/SchemaFigure";
import { JsonLd } from "@/components/JsonLd";
import { content as site, sectionIds, type Locale } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { buttonLinkClass } from "@/components/ui/Button";
import { pageMetadata, techArticleJsonLd } from "@/lib/seo";
import { caseStudy as caseEs } from "@/content/notable-learning.es";
import { caseStudy as caseEn } from "@/content/notable-learning.en";

const content: Record<Locale, typeof caseEs> = { es: caseEs, en: caseEn };

const pathnameKey = "/proyectos/notable-learning" as const;

function meta(locale: Locale) {
  return {
    locale,
    href: pathnameKey,
    title: site[locale].anchorProject.name + site[locale].ui.meta.caseSuffix,
    description: content[locale].meta.description,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(meta(locale as Locale));
}

const body = "max-w-[66ch] space-y-4 text-body";

/** Titular a la izquierda y contenido a la derecha, como las filas de argumento. */
function CaseSection({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return (
    <section className="page pt-20 xl:pt-36" aria-labelledby={id}>
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
        <h2 id={id} className="text-balance font-display text-quote font-semibold">
          {heading}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default async function NotableLearningPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const c = content[locale];
  const s = site[locale];

  return (
    <>
      <JsonLd data={techArticleJsonLd(meta(locale))} />
      <CaseHeader locale={locale} href={pathnameKey} pathSegments={c.pathSegments} />

      <main id="contenido">
        <article>
          <CaseHero
            name={s.anchorProject.name}
            kicker={c.kicker}
            lead={c.lead}
            tldr={c.tldr}
            evidence={c.chips}
            stack={s.anchorProject.stack}
          />

          <CaseSection id={c.context.id} heading={c.context.heading}>
            <div className={body}>
              {c.context.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <SchemaFigure id="schema-case" className="mt-10" {...s.schemaFigure} />
          </CaseSection>

          <CaseSection id={c.decision.id} heading={c.decision.heading}>
            <p className={body}>{c.decision.intro}</p>
          </CaseSection>
          <div className="page mt-10">
            <CaseRows items={c.decision.principles} />
            <div className="grid gap-x-16 border-t border-rule pt-6 lg:grid-cols-[5fr_7fr] xl:pt-10">
              <p className={`lg:col-start-2 ${body}`}>{c.decision.outro}</p>
            </div>
          </div>

          <CaseSection id={c.war.id} heading={c.war.heading}>
            <p className={body}>{c.war.intro}</p>
          </CaseSection>
          <div className="page mt-10">
            <CaseRows items={c.war.layers} />
            <div className="grid items-start gap-x-16 gap-y-8 border-t border-rule pt-8 lg:grid-cols-[5fr_7fr] xl:pt-10">
              <PipelineFigure
                id="pipeline-pdf"
                {...c.war.figure}
                steps={c.war.layers.map(({ label, title }) => ({ label, title }))}
              />
              <div className={body}>
                {c.war.after.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <CaseSection id={c.guards.id} heading={c.guards.heading}>
            <p className={body}>{c.guards.body}</p>
          </CaseSection>
          <blockquote className="page mt-12 xl:mt-20">
            <p className="max-w-[24ch] text-balance text-gradient font-display text-h2 font-semibold md:max-w-none">
              {c.guards.quote}
            </p>
          </blockquote>

          <CaseSection id={c.better.id} heading={c.better.heading}>
            <p className={body}>{c.better.body}</p>
          </CaseSection>

          <section className="page py-16 xl:py-28" aria-labelledby={c.close.id}>
            <GradientFrame>
              <h2 id={c.close.id} className="font-display text-quote font-semibold">
                {c.close.heading}
              </h2>
              <p className="mt-5 max-w-[60ch] text-lead">{c.close.body}</p>
              {/* Link de next-intl: pone el prefijo del locale actual. */}
              <Link
                href={{ pathname: "/", hash: sectionIds.work }}
                className={`${buttonLinkClass("tertiary")} mt-6`}
              >
                <span aria-hidden="true">←</span>
                {c.close.backLabel}
              </Link>
            </GradientFrame>
          </section>

          <footer className="page pb-10">
            <p className="mb-3 border-t border-rule pt-6 text-body-small font-semibold">{c.notesLabel}</p>
            <ol className="space-y-2.5">
              {c.notes.map((nota, i) => (
                <li key={nota} id={`nota-${i + 1}`} className="flex max-w-[72ch] gap-3 text-body-small text-muted">
                  {/* Caja de 44x44 sin mover el glifo: self-start para no
                      estirarse a la altura del li, y -mr-3 absorbe solo el gap
                      para que el texto de la nota empiece justo fuera de la
                      caja y no le robe el tap. */}
                  <a
                    href={`#ref-${i + 1}`}
                    aria-label={c.backToRefAria(i + 1)}
                    className="-mr-3 inline-flex min-h-11 min-w-11 shrink-0 items-start self-start font-mono text-metadata leading-[1.8] text-primary no-underline"
                  >
                    {i + 1}
                  </a>
                  <span>{nota}</span>
                </li>
              ))}
            </ol>
          </footer>
        </article>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
