import { expect, test, type Locator, type Page } from "@playwright/test";

/**
 * Sección "Cómo trabajo". Los valores esperados van escritos aquí, no
 * importados de src/content: el test afirma lo que se aprobó, no lo que el
 * contenido diga hoy.
 *
 * Contrato de marcado que asume:
 *   - el pipeline es `figure ol[aria-label]` con seis `li`; cada `li` es la
 *     caja, con el nombre en el primer `span` y el número en otro oculto al
 *     lector de pantalla;
 *   - la cita es un `blockquote` en gradiente, junto al texto;
 *   - la lista de calidad es el único `ul` de la sección.
 */

const SECTION = "#metodo";
const PIPELINE = `${SECTION} figure ol`;
const PIPELINE_ARIA = "pipeline · revisor de PRs";
const STEPS = ["webhook", "validación", "contexto", "subagentes", "dos etapas", "comentario único"];
const QUALITY_KICKER = "Calidad como práctica";
const FLOW_KICKER = "Flujo asistido por IA";
const QUALITY_ITEMS = 4;

const boxes = (page: Page) => page.locator(`${PIPELINE} > li`);
const quote = (page: Page) => page.locator(`${SECTION} blockquote`);

async function box(el: Locator) {
  const b = await el.boundingBox();
  expect(b, "el elemento tiene caja").not.toBeNull();
  return b!;
}

async function overflow(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** Columnas resueltas (px) del grid más cercano que contiene al elemento. */
async function gridTracks(el: Locator) {
  return el.evaluate((node) => {
    let grid: HTMLElement | null = node.parentElement;
    while (grid && getComputedStyle(grid).display !== "grid") grid = grid.parentElement;
    if (!grid) return null;
    return getComputedStyle(grid)
      .gridTemplateColumns.split(" ")
      .map((v) => parseFloat(v));
  });
}

async function rects(loc: Locator) {
  return loc.evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    }),
  );
}

test.describe("cabecera", () => {
  test("el H2 es «Cómo trabajo», no va numerado y hay lead", async ({ page }) => {
    await page.goto("/");
    const section = page.locator(SECTION);
    await expect(section.locator("h2")).toHaveText("Cómo trabajo");
    await expect(section.getByText(/^0\d\s*·/)).toHaveCount(0);
    await expect(section.locator("p.text-lead-lg")).toHaveCount(1);
    for (const kicker of [FLOW_KICKER, QUALITY_KICKER]) {
      await expect(section.getByText(kicker, { exact: true })).toBeVisible();
    }
  });
});

test.describe("cita y texto", () => {
  for (const [width, columns] of [
    [1280, 2],
    [768, 1],
    [390, 1],
  ] as const) {
    test(`en ${width} van en ${columns === 2 ? "dos columnas iguales" : "una columna, con la cita antes"}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const kicker = page.locator(SECTION).getByText(FLOW_KICKER, { exact: true });
      const tracks = (await gridTracks(quote(page)))!;
      expect(tracks.length).toBe(columns);
      const q = await box(quote(page));
      const k = await box(kicker);
      if (columns === 2) {
        expect(Math.abs(tracks[0]! - tracks[1]!)).toBeLessThanOrEqual(1);
        expect(k.x).toBeGreaterThanOrEqual(q.x + q.width);
      } else {
        expect(k.y).toBeGreaterThanOrEqual(q.y + q.height);
        expect(Math.round(k.x)).toBe(Math.round(q.x));
      }
    });
  }
});

test.describe("pipeline", () => {
  test("es una lista ordenada de seis pasos con su nombre accesible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(PIPELINE)).toHaveAttribute("aria-label", PIPELINE_ARIA);
    await expect(boxes(page).locator("span:first-child")).toHaveText(STEPS);
    await expect(boxes(page).locator("span[aria-hidden]")).toHaveText(["1", "2", "3", "4", "5", "6"]);
  });

  for (const width of [1024, 1280]) {
    test(`en ${width} las seis cajas van en una fila con altura uniforme`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const r = await rects(boxes(page));
      expect(r.length).toBe(6);
      expect(new Set(r.map((b) => b.y)).size, `y de las cajas: ${r.map((b) => b.y).join(", ")}`).toBe(1);
      expect(new Set(r.map((b) => b.h)).size, `alto de las cajas: ${r.map((b) => b.h).join(", ")}`).toBe(1);
      for (let i = 1; i < r.length; i++) {
        expect(r[i]!.x, `la caja ${i} va a la derecha de la anterior`).toBeGreaterThan(r[i - 1]!.x);
      }
    });
  }

  test("en 390 las cajas se apilan en columna y solo crece la última", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/");
    const r = await rects(boxes(page));
    expect(r.length).toBe(6);
    expect(new Set(r.map((b) => b.x)).size, `x de las cajas: ${r.map((b) => b.x).join(", ")}`).toBe(1);
    expect(new Set(r.map((b) => b.w)).size, `ancho de las cajas: ${r.map((b) => b.w).join(", ")}`).toBe(1);
    expect(new Set(r.slice(0, 5).map((b) => b.h)).size, `alto de las cajas: ${r.map((b) => b.h).join(", ")}`).toBe(1);
    expect(r[5]!.h).toBeGreaterThan(r[0]!.h);
    for (let i = 1; i < r.length; i++) {
      expect(r[i]!.y, `la caja ${i} va debajo de la anterior`).toBeGreaterThan(r[i - 1]!.y);
    }
    expect(await overflow(page), "overflow del documento").toBe(0);
    const inner = await page
      .locator(SECTION)
      .evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(inner, "overflow dentro de #metodo").toBeLessThanOrEqual(0);
  });

  test("solo el último paso va en gradiente", async ({ page }) => {
    await page.goto("/");
    const images = await boxes(page).evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).backgroundImage),
    );
    expect(images.slice(0, 5)).toEqual(Array(5).fill("none"));
    expect(images[5]).toContain("linear-gradient");
  });

  test("la figura lleva pie de foto", async ({ page }) => {
    await page.goto("/");
    const caption = page.locator(`${SECTION} figure figcaption`);
    await expect(caption).toHaveCount(1);
    expect((await caption.textContent())?.trim()).not.toBe("");
  });
});

test.describe("cita", () => {
  test("va en gradiente de texto, sin caja ni regla", async ({ page }) => {
    await page.goto("/");
    const border = await quote(page).evaluate((el) => getComputedStyle(el).borderWidth);
    expect(border).toBe("0px");
    const s = await quote(page).locator("p").evaluate((el) => {
      const c = getComputedStyle(el);
      return { image: c.backgroundImage, clip: c.backgroundClip };
    });
    expect(s.image).toContain("linear-gradient");
    expect(s.clip).toBe("text");
  });

  for (const [width, size] of [
    [1280, "44px"],
    [390, "30px"],
  ] as const) {
    test(`el texto de la cita mide ${size} en ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      expect(
        await quote(page).locator("p").evaluate((el) => getComputedStyle(el).fontSize),
      ).toBe(size);
    });
  }
});

test.describe("calidad como práctica", () => {
  test("cuatro ítems sin viñeta del navegador", async ({ page }) => {
    await page.goto("/");
    const items = page.locator(`${SECTION} ul > li`);
    await expect(items).toHaveCount(QUALITY_ITEMS);
    const markers = await items.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).listStyleType),
    );
    expect(new Set(markers), `list-style-type: ${markers.join(", ")}`).toEqual(new Set(["none"]));
    for (let i = 0; i < QUALITY_ITEMS; i++) {
      expect((await items.nth(i).textContent())?.trim(), `texto del ítem ${i}`).not.toBe("");
    }
  });
});
