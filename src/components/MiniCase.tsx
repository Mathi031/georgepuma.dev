import { CaseHeader, CaseHero } from "@/components/CaseHero";
import { GradientFrame } from "@/components/GradientFrame";
import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { ButtonLink, buttonLinkClass } from "@/components/ui/Button";
import type { MiniCase as MiniCaseContent } from "@/content/mini-case";
import { content as site, sectionIds, type Locale, type Project } from "@/content/site";
import { Link } from "@/i18n/navigation";

type MiniCaseProps = {
  locale: Locale;
  project: Project;
  c: MiniCaseContent;
};

/**
 * Los tres mini-casos comparten esta plantilla para que se lean como un mismo
 * formato. Nombre, evidencias y stack vienen de site.*.ts, lo mismo que ya
 * afirma la fila de la home, para no duplicar datos.
 */
export function MiniCase({ locale, project, c }: MiniCaseProps) {
  const [first, ...rest] = c.shots.frames;

  return (
    <>
      <CaseHeader locale={locale} href={c.route} pathSegments={c.pathSegments} />

      <main id="contenido">
        <article>
          <CaseHero
            name={project.name}
            kicker={c.kicker}
            lead={c.lead}
            tldr={c.tldr}
            evidence={project.evidence}
            stack={project.stack}
          />

          {/* Las capturas van antes que las decisiones: la evidencia entra
              primero y el argumento la explica. */}
          <section className="page pt-20 xl:pt-32" aria-labelledby={c.shots.id}>
            <SectionHeading id={c.shots.id} label={c.shots.heading} />
            {first ? (
              <ScreenshotFrame
                {...first}
                slug={project.slug}
                className="[--h:240px] [--k:0.55] md:[--h:480px] md:[--k:0.8] xl:[--h:600px] xl:[--k:1]"
              />
            ) : null}
            <div className="mt-10 grid items-start gap-x-8 gap-y-10 lg:grid-cols-[7fr_5fr] xl:mt-12">
              {rest.map((frame) => (
                <ScreenshotFrame
                  key={frame.image.src}
                  {...frame}
                  slug={project.slug}
                  className="[--h:240px] [--k:0.55] md:[--h:380px] md:[--k:0.75] lg:[--k:0.7]"
                />
              ))}
            </div>
          </section>

          <section className="page pt-20 xl:pt-36" aria-labelledby={c.decisions.id}>
            <SectionHeading id={c.decisions.id} label={c.decisions.heading} />
            <CaseRows items={c.decisions.items} />
          </section>

          <section className="page py-16 xl:py-28" aria-labelledby={c.close.id}>
            <GradientFrame>
              <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
                <div className="min-w-0">
                  <h2 id={c.close.id} className="font-display text-quote font-semibold">
                    {c.close.heading}
                  </h2>
                  <p className="mt-5 max-w-[60ch] text-lead">{c.close.body}</p>
                </div>
                {c.close.pending ? (
                  <div data-pending className="min-w-0">
                    <h3 className="text-caption font-semibold">{site[locale].ui.miniCase.pendingLabel}</h3>
                    <p className="mt-2 max-w-[60ch] text-caption text-muted">{c.close.pending}</p>
                  </div>
                ) : null}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <ButtonLink href={c.close.liveHref} rel="noopener">
                  <span aria-hidden="true">↗</span> {c.close.liveLabel}
                </ButtonLink>
                {/* Link de next-intl: desde /en vuelve a la home inglesa. */}
                <Link
                  href={{ pathname: "/", hash: sectionIds.work }}
                  className={buttonLinkClass("tertiary")}
                >
                  <span aria-hidden="true">←</span>
                  {c.close.backLabel}
                </Link>
              </div>
            </GradientFrame>
          </section>
        </article>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}

/** Filas de argumento: titular a la izquierda, desarrollo a la derecha. */
export function CaseRows({ items }: { items: { title: string; text: string; label?: string }[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-x-16 gap-y-3 border-t border-rule py-6 lg:grid-cols-[5fr_7fr] xl:py-10"
        >
          <div className="min-w-0">
            {item.label ? <p className="mb-2 font-mono text-code text-primary">{item.label}</p> : null}
            <h3 className="text-balance font-display text-h4 font-semibold">{item.title}</h3>
          </div>
          <p className="max-w-[66ch] text-body text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
