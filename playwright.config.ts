import { defineConfig, devices } from "@playwright/test";

// Uçtan uca testler: önce `npm run build`, sonra `npm run e2e`.
// Sunucu anahtarsız başlar; form, sayaç ve asistan kapalı hâlleriyle denenir.
const PORT = 3200;

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.e2e.ts",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "masaustu", use: { ...devices["Desktop Chrome"] } },
    { name: "telefon", use: { ...devices["Pixel 7"] }, testIgnore: "baglantilar.e2e.ts" },
  ],
  webServer: {
    command: `npm run start -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
