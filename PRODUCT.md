# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Principal: líder técnico que contrata (CTO, tech lead, engineering manager) para un equipo remoto. Llega desde un CV, LinkedIn o GitHub y quiere comprobar criterio técnico con evidencia antes de una entrevista.

Secundarios: recruiters, que filtran por rol, stack, disponibilidad y CV, y clientes directos.

## Product Purpose

Portafolio personal de George Puma, Full Stack Developer. Muestra productos en producción, las decisiones detrás y el método de trabajo.

Éxito de una visita: la persona lee un caso de estudio. Es la acción principal del hero; CV y contacto son secundarios.

## Positioning

Cada afirmación lleva su prueba: dato con contexto, captura real, código fuente y CI públicos.

## Operating Context

Sitio en español por defecto y en inglés bajo `/en`. El contenido vive tipado en `src/content/`; editarlo es un commit.

## Capabilities and Constraints

- Home con trabajo, método, experiencia y contacto; cuatro páginas de caso por idioma; `/sistema`, interna y noindex.
- Notable Learning no tiene capturas: su evidencia visual es el diagrama de esquema.
- projsync no tiene página de caso: enlaza a su repositorio.
- Ninguna métrica se publica sin su contexto.

## Brand Commitments

- Nombre visible: `georgepuma.dev`.
- Voz: primera persona, concreta, admite límites y pendientes.
- El copy no se cambia sin pedido expreso.
- Tema claro por defecto y oscuro a elección, con las familias Hanken Grotesk, Inter y JetBrains Mono.

## Evidence on Hand

- Capturas en `public/screenshots/`: Cleo Spa, Ronatello, Studio Equilibrio y projsync.
- Casos en `src/content/`; CV en `public/cv-george-puma.pdf` y `public/cv-george-puma-en.pdf`.
- No hay testimonios ni logos de clientes: no inventarlos.

## Product Principles

1. La evidencia va antes que el argumento.
2. Un dato sin contexto no se publica.
3. Lo pendiente se dice.
4. Todo lo publicado se puede defender en una entrevista.

## Accessibility & Inclusion

WCAG 2.1 AA, verificado con axe en CI. Objetivos táctiles de 44 px como mínimo, foco visible y respeto a `prefers-reduced-motion`.
