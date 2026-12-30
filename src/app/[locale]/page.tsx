import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ActiveSection } from "@/components/ActiveSection";
import { GradientFrame } from "@/components/GradientFrame";
import { JsonLd } from "@/components/JsonLd";
import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SchemaFigure } from "@/components/figures/SchemaFigure";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, buttonLinkClass } from "@/components/ui/Button";
import { MetricList, MetricWithContext } from "@/components/ui/MetricWithContext";
import { TagList } from "@/components/ui/Tag";
import { miniCase as cleoEn } from "@/content/cleo-spa.en";
import { miniCase as cleoEs } from "@/content/cleo-spa.es";
import type { MiniCase } from "@/content/mini-case";
import { miniCase as ronatelloEn } from "@/content/ronatello.en";
import { miniCase as ronatelloEs } from "@/content/ronatello.es";
import {
  content,
  identity,
  sectionIds,
  type ExperienceItem,
  type Locale,
  type Project,
} from "@/content/site";
import { miniCase as studioEn } from "@/content/studio-equilibrio.en";
import { miniCase as studioEs } from "@/content/studio-equilibrio.es";
import { Link } from "@/i18n/navigation";
import { pageMetadata, homeJsonLd } from "@/lib/seo";

/**
 * La vitrina de cada proyecto es la primera captura de su mini-caso, que está a
 * 1280 px: las de la ficha son de 768 y se verían borrosas a este tamaño. `x` e
 * `y` saltan la barra lateral de la aplicación capturada.
 */
const showcases: Record<string, { cases: Record<Locale, MiniCase>; x?: number; y?: number }> = {
  "cleo-spa": { cases: { es: cleoEs, en: cleoEn }, x: 318, y: 44 },
  ronatello: { cases: { es: ronatelloEs, en: ronatelloEn } },
  "studio-equilibrio": { cases: { es: studioEs, en: studioEn }, x: 216 },
};

// Los anchos de la columna de la foto en cada rango.
const photoSizes = "(min-width: 1280px) 224px, (min-width: 768px) 180px, 104px";
// Junto al componente y no en src/content: describe la imagen que pinta aquí.
const photoAlt: Record<Locale, string> = {
  es: "Retrato de George Puma",
  en: "Portrait of George Puma",
};

/**
 * Nombre accesible de un enlace que repite etiqueta: tres cards dicen "Leer el
 * mini-caso →" y el CV aparece en el hero y en Contacto, así que se añade el
 * proyecto o la sección. El texto visible va primero (WCAG 2.5.3) y la flecha
 * se omite: es visual, no se lee.
 */
const linkName = (label: string, name: string) => `${label.replace(/\s*[→↗↓]$/u, "")}: ${name}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { ui } = content[locale as Locale];
  return pageMetadata({
    locale: locale as Locale,
    href: "/",
    title: ui.meta.title,
    description: ui.meta.description,
    ownTitle: false, // el título de la home es el `default` del layout
  });
}

/**
 * Cabecera de un puesto: meta, titular e impacto. La comparten el <summary> de
 * los expandibles y el <div> del compacto, por eso los textos van en <span>: el
 * modelo de contenido de <summary> es phrasing más un encabezado, y un <p> ahí
 * no es marcado válido.
 */
function JobHeader({ job }: { job: ExperienceItem }) {
  return (
    <span className="grid min-w-0 gap-x-8 gap-y-2 xl:grid-cols-[240px_1fr]">
      <span data-meta className="block">
        <span className="nowrap-token block font-mono text-metadata">{job.period}</span>
        <span className="mt-1 block text-label text-muted">
          {job.type}&nbsp;· {job.location}
        </span>
      </span>
      <span className="block min-w-0">
        <h3 className="font-display text-h5 font-semibold">
          {job.company} — {job.role}
        </h3>
        {/* La jerarquía va por peso y color, no por tamaño. */}
        <span className="mt-2 block max-w-[66ch] text-body font-medium">{job.impact}</span>
      </span>
    </span>
  );
}

/** Fila de proyecto: texto y vitrina, que alternan de lado en escritorio. */
function ProjectRow({ project: p, locale, flip }: { project: Project; locale: Locale; flip: boolean }) {
  const showcase = showcases[p.slug];
  const proof = p.proofs[0];
  const link = {
    "aria-label": linkName(p.link.label, p.name),
    className: `${buttonLinkClass("tertiary")} mt-2`,
  };
  return (
    <article
      data-level={p.level}
      className={`mt-20 grid items-center gap-x-16 gap-y-7 xl:mt-32 ${flip ? "xl:grid-cols-[7fr_5fr]" : "xl:grid-cols-[5fr_7fr]"}`}
    >
      {showcase ? (
        <ScreenshotFrame
          image={showcase.cases[locale].shots.frames[0]!.image}
          slug={p.slug}
          x={showcase.x}
          y={showcase.y}
          flip={flip}
          className={`[--h:260px] [--k:0.62] md:[--h:440px] md:[--k:1] xl:[--h:424px] xl:[--k:0.85] ${flip ? "" : "xl:order-2"}`}
        />
      ) : proof ? (
        // Sin captura: el dato ocupa la vitrina.
        <div
          className={`flex min-h-55 flex-col justify-end rounded-[20px] p-7 text-white md:rounded-3xl xl:min-h-80 xl:p-14 ${flip ? "" : "xl:order-2"}`}
          style={{ background: `var(--panel-${p.slug})` }}
        >
          <div data-metric>
            <p className="font-display text-[3rem] font-semibold leading-none tracking-[-0.035em] xl:text-[5rem]">
              {proof.value}
            </p>
            <p className="mt-4 text-body font-medium">{proof.context}</p>
          </div>
        </div>
      ) : null}
      <div className="min-w-0">
        <Badge>{p.badge}</Badge>
        <h3 className="mt-4 font-display text-h3 font-semibold">{p.name}</h3>
        <p className="mt-3 text-body-small text-muted">{p.meta}</p>
        <p className="mt-4 max-w-[62ch] text-body">{p.summary}</p>
        {showcase ? (
          <MetricList items={p.proofs} className="mt-6 gap-x-6 gap-y-4 grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))]" />
        ) : null}
        <TagList items={p.stack} className="mt-6" />
        {p.link.external ? (
          <a href={p.link.href} rel="noopener" {...link}>
            {p.link.label}
          </a>
        ) : (
          <Link href={p.link.href} {...link}>
            {p.link.label}
          </Link>
        )}
      </div>
    </article>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const {
    ui,
    hero,
    anchorProject,
    gridProjects,
    schemaFigure,
    experience,
    stack,
    aiWorkflow,
  } = content[locale];

  // El titular son dos frases: la primera afirma y la segunda, en gradiente,
  // promete la prueba. \s y no un espacio: el contenido lleva nbsp.
  const [claim, promise] = hero.headline.split(/(?<=\.)\s+/);
  // El contenido lleva nbsp a los dos lados del punto; con ambos la cadena es
  // irrompible y no cabe junto a la foto en móvil. Basta con el de delante.
  const status = hero.status.replaceAll("·\u00a0", "· ");
  const expandable = experience.filter((job) => !job.group);
  const grouped = experience.filter((job) => job.group);

  return (
    <>
      <JsonLd data={homeJsonLd(locale)} />
      <SiteHeader locale={locale} href="/">
        <nav
          aria-label={ui.sectionsAria}
          data-section-nav
          className="order-3 flex w-full flex-wrap gap-x-4 min-[361px]:gap-x-5 md:order-none md:ml-auto md:w-auto md:gap-x-6 xl:gap-x-8"
        >
          {(
            [
              [sectionIds.work, ui.nav.work],
              [sectionIds.method, ui.nav.method],
              [sectionIds.experience, ui.nav.experience],
              [sectionIds.contact, ui.nav.contact],
            ] as const
          ).map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              // min-w-11: "Work" en inglés mide 38 de ancho; el resto ya
              // pasa de 44 y no cambia.
              className="inline-flex min-h-11 min-w-11 items-center border-b border-transparent text-body-small font-medium motion-link hover:text-primary aria-[current=location]:border-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <ActiveSection />
      </SiteHeader>

      <main id="contenido">
        {/* Sube por debajo de la cabecera para que la aurora empiece en el
            borde de la ventana. */}
        <section className="-mt-28 bg-(image:--aurora) bg-size-[100%_100%] pb-10 pt-49 md:-mt-20 md:pt-52 xl:pb-14 xl:pt-64">
          <div className="page">
            <h1 className="font-display text-h1 font-bold">
              {claim}{" "}
              <span className="block w-fit text-gradient">{promise}</span>
            </h1>
            {/* Orden del DOM igual al de lectura en móvil; en escritorio la
                foto ocupa la primera columna y la disponibilidad la última. */}
            <div className="mt-8 grid grid-cols-[104px_1fr] items-end gap-x-4 gap-y-6 md:grid-cols-[180px_1fr] md:gap-x-8 xl:mt-14 xl:grid-cols-[224px_1fr_280px] xl:gap-x-12 xl:gap-y-7">
              <picture className="xl:row-span-2">
                <source
                  srcSet="/george-puma-320.avif 320w, /george-puma.avif 640w"
                  sizes={photoSizes}
                  type="image/avif"
                />
                <img
                  src="/george-puma.webp"
                  srcSet="/george-puma-320.webp 320w, /george-puma.webp 640w"
                  sizes={photoSizes}
                  alt={photoAlt[locale]}
                  width={640}
                  height={800}
                  decoding="async"
                  className="aspect-4/5 h-auto w-full rounded-xl object-cover xl:rounded-2xl"
                />
              </picture>
              <div className="self-center text-body-small xl:order-1 xl:self-end">
                <p className="font-semibold">{ui.availability}</p>
                <p data-status className="mt-1 text-muted">
                  {status}
                </p>
              </div>
              <p className="col-span-2 max-w-[62ch] text-lead xl:col-span-1">{hero.lead}</p>
              <nav aria-label={ui.linksAria} className="contents">
                <div className="col-span-2 flex flex-wrap items-center gap-x-7 gap-y-2 xl:order-2 xl:col-span-1">
                  <ButtonLink href={`#${sectionIds.work}`}>{hero.ctas.work}</ButtonLink>
                  <ButtonLink variant="tertiary" href={hero.ctas.cvUrl} download>
                    {hero.ctas.cv}
                  </ButtonLink>
                </div>
                <ul className="col-span-2 flex gap-5 xl:order-3 xl:col-span-1">
                  {identity.social.map((s) => (
                    <li key={s.name}>
                      <ButtonLink variant="tertiary" href={s.href} rel="noopener" className="min-w-11">
                        {s.name}
                      </ButtonLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <div className="page mt-2 xl:mt-6">
          <ul
            aria-label={ui.evidenceAria}
            className="grid divide-y divide-rule border-y border-rule md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {hero.evidence.map((e) => (
              <li key={e.value} className="min-w-0 py-5 md:px-6 md:py-8 md:first:pl-0 md:last:pr-0 xl:px-8">
                <MetricWithContext value={e.value} context={e.source} size="hero" />
              </li>
            ))}
          </ul>
        </div>

        <section
          aria-labelledby={`${sectionIds.work}-h`}
          className="page scroll-mt-6 pt-20 xl:pt-32"
          id={sectionIds.work}
        >
          <SectionHeading id={`${sectionIds.work}-h`} label={ui.headings.work} />

          <GradientFrame as="article" data-level={anchorProject.level}>
            <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[5fr_6fr]">
              <div className="min-w-0">
                <h3 className="font-display text-h2 font-semibold">{anchorProject.name}</h3>
                <p className="mt-5 text-body-small text-muted">{anchorProject.meta}</p>
                <p className="mt-5 max-w-[62ch] text-lead">{anchorProject.summary}</p>
                {anchorProject.decision ? (
                  <p className="mt-5 max-w-[62ch] text-caption text-muted">{anchorProject.decision}</p>
                ) : null}
                {!anchorProject.link.external && (
                  <Link
                    href={anchorProject.link.href}
                    aria-label={linkName(anchorProject.link.label, anchorProject.name)}
                    className={`${buttonLinkClass("tertiary")} mt-4`}
                  >
                    {anchorProject.link.label}
                  </Link>
                )}
              </div>
              <SchemaFigure id="schema-home" {...schemaFigure} />
            </div>
            <MetricList
              items={anchorProject.proofs}
              size="featured"
              className="mt-8 gap-x-8 gap-y-5 border-t border-rule pt-6 md:grid-cols-3 xl:mt-10 xl:pt-8"
            />
            <TagList items={anchorProject.stack} className="mt-6" />
          </GradientFrame>

          {gridProjects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} locale={locale} flip={i % 2 === 1} />
          ))}
        </section>

        <section
          aria-labelledby={`${sectionIds.method}-h`}
          className="page scroll-mt-6 pt-24 xl:pt-40"
          id={sectionIds.method}
        >
          <SectionHeading
            id={`${sectionIds.method}-h`}
            label={ui.headings.method}
            lead={aiWorkflow.lead}
          />

          {/* En HTML y no con PipelineFigure: aquí el texto es texto. */}
          <figure className="mt-8 xl:mt-14">
            <ol
              aria-label={ui.pipelineKicker}
              className="overflow-hidden rounded-[20px] lg:grid lg:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.6fr)] lg:rounded-3xl"
            >
              {aiWorkflow.pipeline.map((step, i) => {
                const last = i === aiWorkflow.pipeline.length - 1;
                return (
                  <li
                    key={step}
                    className={`flex items-center justify-between px-5 lg:h-36 lg:flex-col-reverse lg:items-start lg:p-4 xl:p-5 ${last ? "min-h-20 text-on-gradient" : "min-h-13 text-white"}`}
                    style={{ background: last ? "var(--gradient-fill)" : `var(--step-${i + 1})` }}
                  >
                    <span
                      className={`font-display font-semibold leading-[1.15] ${last ? "text-[1.75rem]" : "text-[1.25rem] lg:text-body xl:text-[1.25rem]"}`}
                    >
                      {step}
                    </span>
                    {/* La lista ordenada ya anuncia la posición. */}
                    <span aria-hidden="true" className="font-mono text-code">
                      {i + 1}
                    </span>
                  </li>
                );
              })}
            </ol>
            <figcaption className="mt-5 text-caption text-muted">{aiWorkflow.pipelineNote}</figcaption>
          </figure>

          <div className="mt-12 grid gap-x-16 gap-y-8 lg:grid-cols-2 xl:mt-14">
            <blockquote>
              <p className="text-balance text-gradient font-display text-quote font-semibold">
                {aiWorkflow.honestyQuote}
              </p>
            </blockquote>
            <div className="max-w-[66ch] space-y-4 text-body">
              <p className="text-body-small text-muted">{aiWorkflow.kicker}</p>
              <p>
                <strong className="font-semibold">{aiWorkflow.intro.lead}</strong>{" "}
                {aiWorkflow.intro.rest}
              </p>
              <p>{aiWorkflow.highlight}</p>
              <p>{aiWorkflow.honestyIntro}</p>
            </div>
          </div>

          <p className="mt-10 text-body-small text-muted xl:mt-16">{aiWorkflow.quality.kicker}</p>
          <ul className="mt-4 grid gap-x-8 md:grid-cols-2 xl:grid-cols-4">
            {aiWorkflow.quality.items.map((item) => (
              <li key={item} className="border-t border-rule py-4 text-caption">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby={`${sectionIds.experience}-h`}
          className="page scroll-mt-6 pb-20 pt-24 xl:pb-32 xl:pt-40"
          id={sectionIds.experience}
        >
          <SectionHeading
            id={`${sectionIds.experience}-h`}
            label={ui.headings.experience}
            aside={ui.headings.experienceKicker}
          />

          {/* Accordion nativo: <details> por puesto, sin JS ni estado. El
              primero abre por defecto y abrir uno no cierra los demás, que es
              el comportamiento por defecto de <details> sin atributo name. */}
          <ol>
            {expandable.map((job, i) => (
              <li key={job.company} className="border-t border-rule">
                {job.compact ? (
                  <div className="py-6">
                    <JobHeader job={job} />
                  </div>
                ) : (
                  <details className="group" open={i === 0}>
                    {/* list-none más el pseudo-elemento de WebKit: el
                        triángulo nativo se retira en los dos motores. */}
                    <summary className="grid cursor-pointer list-none grid-cols-[1fr_24px] items-start gap-x-4 py-6 xl:gap-x-8 [&::-webkit-details-marker]:hidden">
                      <JobHeader job={job} />
                      <span
                        aria-hidden="true"
                        className="text-right font-display text-h5 leading-none text-primary"
                      >
                        <span className="group-open:hidden">+</span>
                        <span className="hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <dl className="motion-accordion pb-6 xl:pl-68">
                      {[
                        { label: ui.experience.context, body: <p className="max-w-[72ch]">{job.context}</p> },
                        {
                          label: ui.experience.scope,
                          body: (
                            <ol className="space-y-2">
                              {(job.scope ?? []).map((item) => (
                                <li key={item} className="max-w-[72ch]">
                                  {item}
                                </li>
                              ))}
                            </ol>
                          ),
                        },
                        {
                          label: ui.experience.result,
                          body: (
                            <>
                              <p className="max-w-[72ch]">{job.result}</p>
                              {job.resultLink ? (
                                <Link href={job.resultLink.href} className={buttonLinkClass("tertiary")}>
                                  {job.resultLink.label}
                                </Link>
                              ) : null}
                            </>
                          ),
                        },
                        { label: ui.experience.tech, body: <TagList items={job.tech ?? []} /> },
                      ].map(({ label, body }) => (
                        <div
                          key={label}
                          className="grid gap-x-6 gap-y-1 border-t border-rule py-4 text-body-small md:grid-cols-[112px_1fr]"
                        >
                          <dt className="text-muted">{label}</dt>
                          <dd className="min-w-0">{body}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                )}
              </li>
            ))}
          </ol>

          {/* La etiqueta de grupo divide la trayectoria: no pertenece al
              puesto que le sigue, así que va fuera de la lista y el grupo
              abre su propia lista. */}
          {grouped.map((job) => (
            <div key={job.company} className="border-t border-rule pt-6">
              <p className="text-body-small text-muted">{job.group}</p>
              <ol>
                <li>
                  <div className="py-6 xl:pr-14">
                    <JobHeader job={job} />
                  </div>
                </li>
              </ol>
            </div>
          ))}

          <div id={sectionIds.stack} className="scroll-mt-6 pt-10 xl:pt-16">
            <h3 className="font-display text-h4 font-semibold">{ui.headings.stack}</h3>
            <dl className="mt-6 grid gap-3 md:grid-cols-3 xl:gap-6">
              {[stack.primary, stack.solid, stack.growing].map((group) => (
                <div key={group.label} className="rounded-2xl bg-surface p-6">
                  <dt className="text-caption font-semibold">{group.label}</dt>
                  <dd className="mt-2 text-body-small text-muted">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          aria-labelledby={`${sectionIds.contact}-h`}
          className="on-gradient py-16 xl:py-24"
          id={sectionIds.contact}
        >
          <div className="page">
            <h2 id={`${sectionIds.contact}-h`} className="font-display text-quote font-semibold">
              {ui.headings.contact}
            </h2>
            {/* El correo es la pieza de la sección: ocupa el ancho disponible,
                y por eso es el único tamaño que depende de la ventana. */}
            <a
              href={`mailto:${identity.email}`}
              className="mt-6 inline-flex min-h-11 items-center font-display text-[clamp(1.375rem,7.7vw,5.5rem)] font-bold leading-[1.1] tracking-[-0.035em] underline decoration-2 underline-offset-[0.14em] motion-link hover:decoration-4 md:decoration-4 md:hover:decoration-6"
            >
              {identity.email}
            </a>
            <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-[7fr_4fr] xl:mt-10">
              <p className="max-w-[66ch] text-body font-medium">{ui.contact.body}</p>
              <div className="text-body-small">
                <p className="font-semibold">{ui.availability}</p>
                {/* Sale de hero.status: un solo origen para el mismo dato. */}
                <p data-status className="mt-1">
                  {status}
                </p>
                {/* nav etiquetado, como los enlaces del hero: son un conjunto, no prosa. */}
                <nav aria-label={ui.contact.linksAria} className="mt-2 flex flex-wrap gap-x-6">
                  <ButtonLink variant="tertiary" href={identity.linkedin} rel="noopener">
                    {ui.contact.linkedin}
                  </ButtonLink>
                  <ButtonLink variant="tertiary" href={identity.github} rel="noopener">
                    {ui.contact.github}
                  </ButtonLink>
                  {/* El hero enlaza al mismo PDF: sin esto, dos enlaces
                      distintos comparten nombre accesible. */}
                  <ButtonLink
                    variant="tertiary"
                    href={hero.ctas.cvUrl}
                    aria-label={linkName(hero.ctas.cv, ui.headings.contact)}
                    download
                  >
                    {hero.ctas.cv}
                  </ButtonLink>
                </nav>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
