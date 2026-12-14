import { expect, test } from "@playwright/test";

test("dil düğmesi bulunulan sayfanın karşılığına gider ve geri döner", async ({ page }) => {
  await page.goto("/projeler/cyberguard-ai");
  await page.locator("header a[hreflang]").click();
  await expect(page).toHaveURL(/\/en\/projects\/cyberguard-ai$/);
  await page.locator("header a[hreflang]").click();
  await expect(page).toHaveURL(/\/projeler\/cyberguard-ai$/);
});

test("proje filtresi listeyi daraltır", async ({ page }) => {
  await page.goto("/projeler");
  const cards = page.locator("main a[href^='/projeler/']");
  const all = await cards.count();
  await page.getByRole("button", { name: "Güvenlik", exact: true }).click();
  await expect.poll(() => cards.count()).toBeLessThan(all);
});

test.describe("yalnızca masaüstü", () => {
  test.skip(({ isMobile }) => isMobile, "Ctrl+K ve tema düğmesi dar ekranda gizli");

  test("Ctrl+K ile projeye gidilir", async ({ page }) => {
    await page.goto("/");
    // Kısayol, sayfa etkileşime hazır olunca dinlenmeye başlar.
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Control+k");
    await page.getByRole("dialog").getByRole("combobox").fill("guv");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/projeler\/cyberguard-ai$/);
  });

  test("tema seçimi sayfa değişince korunur", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const before = await page.locator("html").getAttribute("data-theme");
    await page.getByRole("button", { name: /temaya geç/ }).click();
    const after = await page.locator("html").getAttribute("data-theme");
    expect(after).not.toBe(before);
    await page.goto("/projeler");
    await expect(page.locator("html")).toHaveAttribute("data-theme", after!);
  });
});

test("teklif formu kısa açıklamayı kabul etmez", async ({ page }) => {
  await page.goto("/#iletisim");
  await page.waitForLoadState("networkidle");
  const form = page.locator("#iletisim form");
  await form.locator("textarea[name=message]").fill("kısa");
  await form.getByRole("button", { name: "E-postayı hazırla" }).click();
  await expect(form.getByRole("alert")).toContainText("en az 20 karakter");
});

test("sızıntı demosu yönteme göre sonucu değiştirir", async ({ page }) => {
  await page.goto("/yazilar/cyberguard-olcum-hatasi");
  await page.waitForLoadState("networkidle");
  const demo = page.locator("figure").filter({ hasText: "Kendin dene" });
  await expect(demo.locator("dd").first()).toContainText("%100");
  await demo.getByRole("radio", { name: /Önce böl/ }).click();
  await expect(demo.locator("dd").first()).toContainText("%0");
});
