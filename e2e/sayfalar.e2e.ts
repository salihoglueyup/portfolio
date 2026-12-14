import { expect, test } from "@playwright/test";
import { allPages } from "@/lib/pages";

// Sitedeki her sayfa iki dilde: açılıyor mu, dili doğru mu, tek h1 var mı, taşma ve konsol hatası yok mu.
const pages = allPages().flatMap((page) => [
  { path: page.tr, lang: "tr" },
  { path: page.en, lang: "en" },
]);

for (const { path, lang } of pages) {
  test(`sayfa ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "yatay taşma").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("bilinmeyen adres 404 döner", async ({ page }) => {
  expect((await page.goto("/olmayan-sayfa"))?.status()).toBe(404);
  expect((await page.goto("/en/projects/olmayan"))?.status()).toBe(404);
});
