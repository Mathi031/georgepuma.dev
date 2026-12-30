import type { ComponentProps, ReactNode } from "react";
import { Brand } from "@/components/Brand";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { content, type Locale } from "@/content/site";

type SiteHeaderProps = {
  locale: Locale;
  /** Clave de pathnames de la página actual, para el selector de idioma. */
  href: ComponentProps<typeof LocaleSwitcher>["href"];
  /** Páginas de caso: la marca lleva la flecha de volver. */
  back?: boolean;
  /** Navegación de secciones en la home, ruta en los casos. */
  children: ReactNode;
};

/** El fondo de color lo pinta la sección que sigue, que sube por debajo. */
export function SiteHeader({ locale, href, back, children }: SiteHeaderProps) {
  const { ui } = content[locale];
  return (
    <header className="page relative z-10 flex flex-wrap items-center justify-between gap-x-8 pt-2 md:flex-nowrap md:py-4">
      <Brand aria={ui.brandAria} back={back} />
      {children}
      <div className="flex items-center gap-2 md:gap-4">
        <LocaleSwitcher locale={locale} href={href} aria={ui.langAria} />
        <ThemeToggle locale={locale} />
      </div>
    </header>
  );
}
