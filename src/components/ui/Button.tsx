import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary";

/**
 * `Button` renderiza <button> y `ButtonLink` renderiza <a>. Comparten estilo,
 * no elemento, para que el lector de pantalla anuncie "botón" solo cuando algo
 * ejecuta una acción y "enlace" cuando navega.
 */
const base =
  "inline-flex items-center justify-center gap-2 motion-link";

const variants: Record<Variant, string> = {
  primary:
    "min-h-14 rounded-full bg-(image:--gradient-fill) px-8 text-body font-semibold text-on-gradient " +
    "not-disabled:hover:bg-none not-disabled:hover:bg-ink not-disabled:hover:text-bg " +
    "disabled:bg-none disabled:bg-surface-muted disabled:text-muted disabled:cursor-not-allowed",
  // En disabled el relleno pasa a surface-muted, igual que el primario: un
  // borde de 1.3:1 sobre bg no basta por sí solo para comunicar el estado.
  secondary:
    "min-h-14 rounded-full border border-ink px-8 text-body font-semibold text-ink hover:border-primary hover:text-primary " +
    "active:bg-surface-muted disabled:border-rule disabled:bg-surface-muted " +
    "disabled:text-muted disabled:cursor-not-allowed",
  tertiary:
    "min-h-12 text-caption font-medium text-primary underline underline-offset-4 hover:text-primary-hover " +
    "disabled:text-muted disabled:no-underline disabled:cursor-not-allowed",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: { variant?: Variant; children: ReactNode } & ComponentProps<"button">) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: { variant?: Variant; children: ReactNode } & ComponentProps<"a">) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}

/**
 * Mismas clases de ButtonLink, para componer sobre `Link` de next-intl, que
 * necesita ser el propio elemento con prefijo de locale y no envolver un <a>.
 */
export function buttonLinkClass(variant: Variant = "primary") {
  return `${base} ${variants[variant]}`;
}
