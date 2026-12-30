---
name: georgepuma.dev
description: Portada Aurora y cuerpo Brasa, en dos temas; claro por defecto
colors:
  bg: "#f7fbf4"
  surface: "#ffffff"
  surface-muted: "#e9f1e4"
  border: "#cfdccb"
  text: "#0c1f17"
  text-secondary: "#44584d"
  primary: "#0a5f45"
  accent-muted: "#d9f2d3"
  success: "#196b45"
  warning: "#7d5400"
  error: "#b3261e"
  on-gradient: "#06120d"
  fill-1: "#34dbb0"
  fill-2: "#a3e635"
  fill-3: "#fde047"
  text-gradient-1: "#04785a"
  text-gradient-2: "#2f7d1a"
  text-gradient-3: "#677a06"
  dark-bg: "#04161a"
  dark-surface: "#0a252b"
  dark-surface-muted: "#10353c"
  dark-border: "#24474e"
  dark-text: "#effcfb"
  dark-text-secondary: "#abcaca"
  dark-primary: "#5eead4"
  dark-accent-muted: "#0f3f42"
  dark-fill-1: "#2dd4bf"
  dark-fill-2: "#a7f3d0"
  dark-fill-3: "#ff9f87"
typography:
  h1: { fontFamily: "Hanken Grotesk Variable", fontSize: "92px", lineHeight: 0.98, letterSpacing: "-0.035em" }
  h2: { fontFamily: "Hanken Grotesk Variable", fontSize: "56px", lineHeight: 1.05, letterSpacing: "-0.03em" }
  h3: { fontFamily: "Hanken Grotesk Variable", fontSize: "48px", lineHeight: 1.05, letterSpacing: "-0.02em" }
  quote: { fontFamily: "Hanken Grotesk Variable", fontSize: "44px", lineHeight: 1.15, letterSpacing: "-0.02em" }
  lead: { fontFamily: "Inter Variable", fontSize: "19px", lineHeight: 1.6 }
  body: { fontFamily: "Inter Variable", fontSize: "17px", lineHeight: 1.65 }
  metadata: { fontFamily: "JetBrains Mono Variable", fontSize: "13px", lineHeight: 1.6 }
rounded:
  sm: "2px"
  md: "4px"
  frame: "20px"
---

# Design System: georgepuma.dev

Fuente de verdad: `src/app/globals.css`. Referencia viva: `/sistema`.

## Overview

Portada con una aurora de color detrás del titular y cuerpo sobrio, donde el color lo ponen los paneles de los proyectos, el pipeline y el contacto. El sitio abre en claro sin mirar la preferencia del sistema; el botón de la cabecera cambia a oscuro y recuerda la elección en `localStorage`.

## Colors

- `primary` queda para enlaces, foco, métricas y el nodo destacado del esquema.
- Tres gradientes: `--gradient-fill` (CTA, último paso del pipeline, contacto, siempre con tinta `on-gradient`), `--gradient-text` (remate del titular, cita, métricas de portada, nombre del caso) y `--gradient-frame` (marco de Notable Learning y del cierre).
- En claro, `--gradient-text` es más oscuro que el relleno: el relleno no contrasta como letra sobre `bg`.
- Cada proyecto tiene su panel, `--panel-<slug>`.
- Los pares y las paradas de gradiente se verifican en los dos temas en `tests/contrast.spec.ts`. Axe no mide texto sobre gradientes.

## Typography

Hanken Grotesk en titulares, Inter en cuerpo. JetBrains Mono solo en métricas, fechas, stack, rutas y código. Los tamaños cambian por rango (1279, 767 y 360 px), no con `vw`. La escala está cerrada: un tamaño que no está en `@theme` no existe.

## Layout

Contenedor `page` de 1280 px con margen de 20, 36 y 64 px. Los proyectos alternan texto y vitrina en 5/7 desde 1280 px; por debajo, la vitrina va encima. Las secciones no llevan número ni rótulo previo.

## Elevation & Depth

Sin sombras. La profundidad sale de superficie, filete de 1 px y gradiente.

## Shapes

20 px en marcos y paneles, píldora en el CTA y las insignias, 2 a 4 px en código.

## Components

`SiteHeader`, `SiteFooter`, `ThemeToggle`, `ThemeScript`, `CaseHeader` y `CaseHero`, `GradientFrame`, `ScreenshotFrame`, `SchemaFigure`, `MetricWithContext`, `Button`, `Badge`, acordeón nativo con `details`.

La aurora se regenera con `pnpm aurora`.
