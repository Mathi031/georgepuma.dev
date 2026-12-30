import { defineConfig } from "@playwright/test";

// Parametrizado para poder testear en otro puerto si el 3000 está ocupado
// por otro proyecto (reuseExistingServer reutiliza lo que haya escuchando).
const port = process.env.PORT ?? "3000";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
  },
  // El tema oscuro no depende de la preferencia del sistema sino de la elección
  // guardada, así que su project la siembra en localStorage. Repite lo que
  // depende del color; la disposición es la misma en los dos temas.
  projects: [
    { name: "light" },
    {
      name: "dark",
      testMatch: ["a11y.spec.ts", "contrast.spec.ts", "focus.spec.ts", "tokens.spec.ts"],
      use: {
        storageState: {
          cookies: [],
          origins: [
            { origin: `http://localhost:${port}`, localStorage: [{ name: "theme", value: "dark" }] },
          ],
        },
      },
    },
  ],
  webServer: {
    command: "pnpm start",
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: port },
  },
});
