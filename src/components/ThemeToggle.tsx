"use client";

import { useLayoutEffect } from "react";
import type { Locale } from "@/content/site";

const KEY = "theme";

const labels: Record<Locale, { dark: string; light: string }> = {
  es: { dark: "Cambiar a tema oscuro", light: "Cambiar a tema claro" },
  en: { dark: "Switch to dark theme", light: "Switch to light theme" },
};

// localStorage lanza si el navegador bloquea el almacenamiento: el botón debe
// seguir cambiando el tema aunque no pueda recordarlo.
function stored() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/**
 * Sin estado de React: el tema vive en <html data-theme> y es el CSS quien
 * muestra el icono y el nombre accesible que tocan (display: none los saca del
 * nombre). Así el servidor no tiene que adivinar la elección guardada.
 */
export function ThemeToggle({ locale }: { locale: Locale }) {
  // Al cambiar de idioma React vuelve a montar <html> y borra el atributo que
  // puso ThemeScript, que no se ejecuta otra vez en navegación de cliente.
  useLayoutEffect(() => {
    if (stored() === "dark") document.documentElement.dataset.theme = "dark";
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try {
      localStorage.setItem(KEY, dark ? "dark" : "light");
    } catch {}
  };

  const icon = {
    "aria-hidden": true,
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-12 flex-none cursor-pointer items-center justify-center rounded-full border border-rule text-ink motion-link hover:text-primary noscript:hidden"
    >
      <span className="dark:hidden">
        <svg {...icon}>
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        </svg>
        <span className="sr-only">{labels[locale].dark}</span>
      </span>
      <span className="hidden dark:inline">
        <svg {...icon}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <span className="sr-only">{labels[locale].light}</span>
      </span>
    </button>
  );
}
