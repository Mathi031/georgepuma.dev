import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { MetricList, MetricWithContext } from "@/components/ui/MetricWithContext";
import { ProseLink } from "@/components/ui/ProseLink";
import { TagList } from "@/components/ui/Tag";

/**
 * Referencia visual del design system. Es una herramienta de revisión, no una
 * página del sitio: por eso vive fuera de [locale] (no necesita traducción, no
 * entra en InternalRoute ni en el selector de idioma) y va con noindex.
 *
 * No se añade a src/app/sitemap.ts, que enumera sus rutas a mano.
 */
export const metadata: Metadata = {
  title: "Referencia del design system",
  robots: { index: false, follow: false },
};

// El hex y el ratio son solo etiqueta: la muestra se pinta con var() y sigue al
// tema activo, así que si globals.css cambia y esta lista no, el desajuste se
// ve en la propia página. Ratios sobre bg salvo indicación.
const COLORS: { name: string; light: string; dark: string; use: string; ratio?: string }[] = [
  { name: "--color-bg", light: "#F7FBF4", dark: "#04161A", use: "Fondo de página" },
  { name: "--color-surface", light: "#FFFFFF", dark: "#0A252B", use: "Tarjetas de stack, nodos" },
  { name: "--color-surface-muted", light: "#E9F1E4", dark: "#10353C", use: "Código, disabled" },
  { name: "--color-border", light: "#CFDCCB", dark: "#24474E", use: "Filetes", ratio: "decorativo" },
  { name: "--color-text", light: "#0C1F17", dark: "#EFFCFB", use: "Tinta principal", ratio: "16.39:1 y 17.61:1" },
  { name: "--color-text-secondary", light: "#44584D", dark: "#ABCACA", use: "Meta, pies", ratio: "7.30:1 y 10.60:1" },
  { name: "--color-primary", light: "#0A5F45", dark: "#5EEAD4", use: "Enlaces, numerales, foco", ratio: "7.33:1 y 12.51:1" },
  { name: "--color-primary-hover", light: "#0C1F17", dark: "#FF9F87", use: "Hover de enlace", ratio: "16.39:1 y 9.31:1" },
  { name: "--color-success", light: "#196B45", dark: "#6EE7B7", use: "Badge semántico", ratio: "6.21:1 y 12.14:1" },
  { name: "--color-warning", light: "#7D5400", dark: "#FCD34D", use: "Badge semántico", ratio: "6.39:1 y 12.83:1" },
  { name: "--color-error", light: "#B3261E", dark: "#FDA4A4", use: "Badge semántico", ratio: "6.24:1 y 9.71:1" },
  { name: "--color-accent-muted", light: "#D9F2D3", dark: "#0F3F42", use: "Badge, línea de código, selección", ratio: "6.43:1 y 7.84:1 con primary" },
];

const GRADIENTS = [
  { name: "--gradient-fill", use: "Botón primario, último paso, Contacto. Siempre con tinta on-gradient" },
  { name: "--gradient-text", use: "Segunda frase del H1, métricas de portada, citas y nombre del caso" },
  { name: "--gradient-frame", use: "Marco del proyecto destacado y cierre de caso" },
  { name: "--panel-cleo-spa", use: "Vitrina de Cleo Spa" },
  { name: "--panel-ronatello", use: "Vitrina de Ronatello" },
  { name: "--panel-studio-equilibrio", use: "Vitrina de Studio Equilibrio" },
  { name: "--panel-projsync", use: "Vitrina de projsync" },
];

const TYPE: { role: string; cls: string; spec: string }[] = [
  { role: "h1-case", cls: "font-display text-h1-case font-bold", spec: "Hanken 700 / 120-96-60" },
  { role: "h1", cls: "font-display text-h1 font-bold", spec: "Hanken 700 / 92-72-46" },
  { role: "h2", cls: "font-display text-h2 font-semibold", spec: "Hanken 600 / 56-48-40" },
  { role: "h3", cls: "font-display text-h3 font-semibold", spec: "Hanken 600 / 48-40-36" },
  { role: "quote", cls: "font-display text-quote font-semibold", spec: "Hanken 600 / 44-36-30" },
  { role: "h4", cls: "font-display text-h4 font-semibold", spec: "Hanken 600 / 32-24" },
  { role: "h5", cls: "font-display text-h5 font-semibold", spec: "Hanken 600 / 24-21" },
  { role: "lead-lg", cls: "text-lead-lg", spec: "Inter 400 / 22-18" },
  { role: "lead", cls: "text-lead", spec: "Inter 400 / 19-17" },
  { role: "body", cls: "text-body", spec: "Inter 400 / 17 / 1.65 / 66ch" },
  { role: "caption", cls: "text-caption", spec: "Inter 400 / 16 / 1.55" },
  { role: "body-small", cls: "text-body-small", spec: "Inter 400 / 15 / 1.6" },
  { role: "label", cls: "text-label font-medium", spec: "Inter 500 / 14" },
  { role: "code", cls: "font-mono text-code", spec: "JetBrains 400 / 14 / 1.6" },
  { role: "metadata", cls: "font-mono text-metadata", spec: "JetBrains 400 / 13" },
];

const SAMPLE = `export function Button({ variant = "primary" }: Props) {
  // La línea destacada usa accent-muted de fondo y primary de tinta.
  return <button className={variants[variant]} />;
}`;

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-rule py-6">
      <p className="mb-4 font-mono text-metadata text-muted">{title}</p>
      {children}
    </div>
  );
}

export default function SistemaPage() {
  return (
    <main className="page py-12">
      <header className="mb-16">
        <div className="flex justify-end">
          <ThemeToggle locale="es" />
        </div>
        <h1 className="mt-4 font-display text-h1 font-bold">Design system</h1>
        <p className="mt-8 max-w-[66ch] text-lead text-muted">
          Dos temas, claro por defecto. El color fuerte vive en gradientes y vitrinas; el
          texto y los controles se quedan en tinta y un acento. Esta página no está indexada
          y no forma parte del sitio público.
        </p>
      </header>

      <section aria-labelledby="color" className="mb-24">
        <SectionHeading id="color" label="Color" />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COLORS.map((c) => (
            <li key={c.name} className="rounded-md border border-rule bg-surface p-4">
              <div
                className="mb-3 h-16 w-full rounded-sm border border-rule"
                style={{ background: `var(${c.name})` }}
              />
              <p className="break-safe font-mono text-metadata">{c.name}</p>
              <p className="mt-1 font-mono text-metadata text-muted">
                {c.light} · {c.dark}
              </p>
              <p className="mt-2 text-body-small text-muted">{c.use}</p>
              {c.ratio ? (
                <p className="mt-1 text-label text-muted">{c.ratio}</p>
              ) : null}
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GRADIENTS.map((g) => (
            <li key={g.name} className="min-w-0">
              <div className="h-24 w-full rounded-2xl" style={{ background: `var(${g.name})` }} />
              <p className="break-safe mt-3 font-mono text-metadata">{g.name}</p>
              <p className="mt-1 text-body-small text-muted">{g.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tipografia" className="mb-24">
        <SectionHeading id="tipografia" label="Tipografía" />
        {TYPE.map((t) => (
          <div key={t.role} className="grid gap-2 border-t border-rule py-6 md:grid-cols-[320px_1fr]">
            <div className="break-safe">
              <p className="font-mono text-metadata text-primary">{t.role}</p>
              <p className="mt-1 text-label text-muted">{t.spec}</p>
            </div>
            <p className={`break-safe ${t.cls}`}>
              Construyo productos web que llegan a producción
            </p>
          </div>
        ))}
      </section>

      <section id="primitivas-seccion" aria-labelledby="primitivas" className="mb-24">
        <SectionHeading id="primitivas" label="Primitivas" />

        <Row title="Botón primario">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Escríbeme</Button>
            <Button disabled>No disponible</Button>
          </div>
        </Row>

        <Row title="Botón secundario">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="secondary">Ver el trabajo</Button>
            <Button variant="secondary" disabled>
              No disponible
            </Button>
          </div>
        </Row>

        <Row title="Botón terciario / enlace CTA">
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink variant="tertiary" href="#primitivas-seccion">
              <span className="nowrap-token">Ver el trabajo&nbsp;&rarr;</span>
            </ButtonLink>
          </div>
        </Row>

        <Row title="Enlace en prosa">
          <p className="max-w-[66ch] text-body">
            El subrayado es permanente y en hover pasa a primary:{" "}
            <ProseLink href="#primitivas-seccion">un enlace dentro de un párrafo</ProseLink>, para que
            se distinga sin depender del color.
          </p>
        </Row>

        <Row title="Badge: borde, accent y semánticos">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>En producción</Badge>
            <Badge variant="accent">Disponible</Badge>
            <Badge variant="success">Activo</Badge>
            <Badge variant="warning">En revisión</Badge>
            <Badge variant="error">Caído</Badge>
          </div>
        </Row>

        <Row title="Tags de tecnología">
          <TagList items={["Next.js", "TypeScript", "Tailwind", "Supabase", "Playwright"]} />
        </Row>

        <Row title="Métrica con contexto: portada, caso, destacado y fila">
          <div className="flex flex-wrap gap-12">
            <MetricWithContext size="hero" value="500+" context="escuelas en producción" />
            <MetricWithContext size="case" value="12 días" context="de brief a producción" />
            <MetricWithContext size="featured" value="29 entidades" context="esquema con RBAC" />
          </div>
          <MetricList
            className="mt-8 gap-6 md:grid-cols-2"
            items={[
              { value: "500+ escuelas", context: "LMS en producción desde 2025" },
              { value: "WCAG 2.1 AA", context: "verificado con axe en CI" },
            ]}
          />
        </Row>

        <Row title="Bloque de código: línea destacada">
          <CodeBlock code={SAMPLE} highlight={[2]} label="Ejemplo de bloque de código" />
        </Row>

        <Row title="No ruptura: nowrap solo en tres tokens">
          <p className="max-w-[66ch] text-body-small text-muted">
            <span className="nowrap-token">GMT&#8209;5</span> ·{" "}
            <span className="nowrap-token">12&nbsp;jun&nbsp;2026</span> ·{" "}
            <span className="nowrap-token">CI&nbsp;&#8599;</span>
          </p>
        </Row>
      </section>

      <footer className="border-t border-rule py-6 font-mono text-metadata text-muted">
        Referencia interna, no indexada
      </footer>
    </main>
  );
}
