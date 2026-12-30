import { expect, test, type Page } from "@playwright/test";

/**
 * Tema claro y oscuro. El sitio abre en claro aunque el sistema pida oscuro, el
 * botón cambia y recuerda la elección, y la elección guardada se aplica antes
 * del primer pintado.
 */

const theme = (page: Page) =>
  page.evaluate(() => document.documentElement.dataset.theme ?? "light");
const toggle = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

test.describe("con el sistema en oscuro", () => {
  test.use({ colorScheme: "dark" });
  test("el sitio abre en claro", async ({ page }) => {
    await page.goto("/");
    expect(await theme(page)).toBe("light");
  });
});

for (const [path, toDark, toLight] of [
  ["/", "Cambiar a tema oscuro", "Cambiar a tema claro"],
  ["/en/projects/ronatello", "Switch to dark theme", "Switch to light theme"],
] as const) {
  test(`el botón de ${path} cambia el tema, su nombre y lo recuerda`, async ({ page }) => {
    await page.goto(path);
    const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const light = await bg();
    await expect(toggle(page, toLight)).toHaveCount(0);

    await toggle(page, toDark).click();
    expect(await theme(page)).toBe("dark");
    expect(await bg()).not.toBe(light);

    await page.reload();
    expect(await theme(page), "tras recargar").toBe("dark");

    await toggle(page, toLight).focus();
    await page.keyboard.press("Enter");
    expect(await theme(page), "con teclado").toBe("light");
    await page.reload();
    expect(await theme(page), "la vuelta a claro también se recuerda").toBe("light");
  });
}

// React vuelve a montar <html> al cambiar de idioma y borra data-theme.
test("el tema sobrevive al cambio de idioma sin recargar", async ({ page }) => {
  await page.goto("/");
  await toggle(page, "Cambiar a tema oscuro").click();
  await page.locator('a[hreflang="en"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(toggle(page, "Switch to light theme")).toBeVisible();
});

test("la elección guardada se aplica antes de pintar y sin infringir la CSP", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) violations.push(m.text());
  });
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  // Cuando el parser crea <body>, el script del <head> ya tuvo que correr.
  await page.addInitScript(() => {
    new MutationObserver((_, o) => {
      if (!document.body) return;
      (window as unknown as { atBody?: string }).atBody = document.documentElement.dataset.theme;
      o.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("/");
  expect(await page.evaluate(() => (window as unknown as { atBody?: string }).atBody)).toBe("dark");
  expect(violations).toEqual([]);
});

test("el botón mide al menos 44x44 a 360", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const b = (await toggle(page, "Cambiar a tema oscuro").boundingBox())!;
  expect(Math.min(b.width, b.height)).toBeGreaterThanOrEqual(44);
});
