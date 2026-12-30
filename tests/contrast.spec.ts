import { expect, test } from "@playwright/test";

/**
 * Matriz de pares del sistema de color, en los dos temas. Los tokens se leen
 * resueltos en runtime con una sonda y el ratio WCAG se calcula aquí, así que
 * el test verifica el color que el navegador pinta de verdad, no el hex escrito
 * en el CSS.
 *
 * El mínimo de cada par es el ratio documentado en /sistema, con un margen de
 * una centésima para el redondeo: si alguien retoca un hex "un poco", el par
 * deja de cumplir su promesa documentada y no solo el umbral genérico de AA.
 */
const TOLERANCE = 0.01;

type Pair = { fg: string; bg: string; light: number; dark: number };

// El array es data a propósito: los pares nuevos del sistema se añaden aquí.
const pairs: Pair[] = [
  { fg: "--color-text", bg: "--color-bg", light: 16.39, dark: 17.61 },
  { fg: "--color-text-secondary", bg: "--color-bg", light: 7.3, dark: 10.6 },
  { fg: "--color-primary", bg: "--color-bg", light: 7.33, dark: 12.51 },
  { fg: "--color-primary-hover", bg: "--color-bg", light: 16.39, dark: 9.31 },
  { fg: "--color-primary", bg: "--color-accent-muted", light: 6.43, dark: 7.84 },
  { fg: "--color-text", bg: "--color-accent-muted", light: 4.5, dark: 4.5 },
  { fg: "--color-success", bg: "--color-bg", light: 6.21, dark: 12.14 },
  { fg: "--color-warning", bg: "--color-bg", light: 6.39, dark: 12.83 },
  { fg: "--color-error", bg: "--color-bg", light: 6.24, dark: 9.71 },
  // Nodo destacado del esquema.
  { fg: "--color-on-primary", bg: "--color-primary", light: 7.68, dark: 12.9 },
  { fg: "--color-text", bg: "--color-surface", light: 4.5, dark: 4.5 },
  { fg: "--color-text", bg: "--color-surface-muted", light: 4.5, dark: 4.5 },
  { fg: "--color-text-secondary", bg: "--color-surface", light: 4.5, dark: 4.5 },
  { fg: "--color-text-secondary", bg: "--color-surface-muted", light: 4.5, dark: 4.5 },
];

function luminance(rgb: readonly [number, number, number]): number {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
): number {
  const [hi, lo] =
    luminance(a) >= luminance(b)
      ? [luminance(a), luminance(b)]
      : [luminance(b), luminance(a)];
  return (hi + 0.05) / (lo + 0.05);
}

function parseRgb(value: string): [number, number, number] {
  const m = value.match(/\d+(?:\.\d+)?/g);
  if (!m || m.length < 3) throw new Error(`color no parseable: ${value}`);
  return [Number(m[0]), Number(m[1]), Number(m[2])];
}

test("todos los pares de tokens cumplen AA en el tema activo", async ({ page }, { project }) => {
  const theme = project.name === "dark" ? "dark" : "light";
  await page.goto("/");
  for (const pair of pairs) {
    const probe = await page.evaluate(
      ({ fg, bg }) => {
        const el = document.createElement("span");
        el.style.color = `var(${fg})`;
        el.style.backgroundColor = `var(${bg})`;
        document.body.appendChild(el);
        const s = getComputedStyle(el);
        const out = { color: s.color, background: s.backgroundColor };
        el.remove();
        return out;
      },
      { fg: pair.fg, bg: pair.bg },
    );
    const ratio = contrastRatio(parseRgb(probe.color), parseRgb(probe.background));
    expect
      .soft(ratio, `${pair.fg} sobre ${pair.bg} → ${ratio.toFixed(2)}:1`)
      .toBeGreaterThanOrEqual(pair[theme] - TOLERANCE);
  }
  // border/bg es decorativo (sin requisito de texto): solo informativo.
  const line = await page.evaluate(() => {
    const el = document.createElement("span");
    el.style.color = "var(--color-border)";
    el.style.backgroundColor = "var(--color-bg)";
    document.body.appendChild(el);
    const s = getComputedStyle(el);
    const out = { color: s.color, background: s.backgroundColor };
    el.remove();
    return out;
  });
  console.log(
    `border/bg (decorativo): ${contrastRatio(parseRgb(line.color), parseRgb(line.background)).toFixed(2)}:1`,
  );
});

/**
 * Axe no evalúa texto sobre gradientes ni letra pintada con uno, así que se
 * mide aquí cada parada: entre dos paradas el color es una mezcla, y el mínimo
 * cae en una de ellas o muy cerca. 4.5 también para el texto grande.
 */
test("la tinta contrasta con cada parada de los gradientes y pasos", async ({ page }) => {
  await page.goto("/");
  const v = await page.evaluate(() => {
    const s = getComputedStyle(document.documentElement);
    const get = (n: string) => s.getPropertyValue(n).trim();
    return {
      bg: get("--color-bg"),
      ink: get("--color-on-gradient"),
      fill: get("--gradient-fill"),
      text: get("--gradient-text"),
      steps: [1, 2, 3, 4, 5].map((i) => get(`--step-${i}`)),
    };
  });
  const rgb = (hex: string) =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
  const stops = (g: string) => g.match(/#[0-9a-f]{6}/gi) ?? [];
  const cases = [
    ...stops(v.fill).map((c) => ["tinta sobre relleno", v.ink, c]),
    ...stops(v.text).map((c) => ["texto en gradiente", c, v.bg]),
    ...v.steps.map((c) => ["blanco sobre paso", "#ffffff", c]),
  ] as [string, string, string][];
  expect(cases).toHaveLength(11);
  for (const [name, fg, bg] of cases) {
    const ratio = contrastRatio(rgb(fg), rgb(bg));
    expect.soft(ratio, `${name}: ${fg} sobre ${bg} → ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
  }
});
