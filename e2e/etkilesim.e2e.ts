import { expect, test } from "@playwright/test";

test("dil bağlantısı bulunulan sayfanın karşılığına gider ve geri döner", async ({ page }) => {
  await page.goto("/projeler/cyberguard-ai");
  await page.locator("footer a[hreflang]").click();
  await expect(page).toHaveURL(/\/en\/projects\/cyberguard-ai$/);
  await page.locator("footer a[hreflang]").click();
  await expect(page).toHaveURL(/\/projeler\/cyberguard-ai$/);
});

test.describe("telefon menüsü", () => {
  test.skip(({ isMobile }) => !isMobile, "yalnızca dar ekranda");

  test("açılır, sayfaya götürür ve kapanır", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Menüyü aç" }).click();
    const menu = page.getByRole("dialog", { name: "Ana menü" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "Yazılar" }).click();
    await expect(page).toHaveURL(/\/yazilar$/);
    await expect(menu).toBeHidden();
  });

  test("Esc ile kapanır, arama menüsünü açabilir", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Menüyü aç" }).click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Ana menü" })).toBeHidden();
    await page.getByRole("button", { name: "Menüyü aç" }).click();
    await page.getByRole("button", { name: "Ara veya sor" }).click();
    await expect(page.getByRole("dialog").getByRole("combobox")).toBeVisible();
  });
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

test("404 sayfası önerilerle açılır ve aramayı başlatır", async ({ page }) => {
  const res = await page.goto("/projeler/olmayan-proje");
  expect(res?.status()).toBe(404);
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("navigation", { name: "Belki bunlardan biri" }).getByRole("link")).toHaveCount(5);
  await page.locator("main").getByRole("button", { name: "Ara veya sor" }).click();
  await expect(page.getByRole("dialog").getByRole("combobox")).toBeVisible();
});

test("araçlar sayfası hesaplar", async ({ page }) => {
  await page.goto("/araclar");
  await page.waitForLoadState("networkidle");
  const memory = page.locator("figure").filter({ hasText: "Hangi model" });
  await memory.getByRole("radio", { name: /16 bit/ }).click();
  await expect(memory.locator("[aria-live]")).toContainText("GB");
  const auto = page.locator("figure").filter({ hasText: "otomatikleştirmek" });
  await auto.getByRole("spinbutton").fill("100");
  await expect(auto).toContainText("yıllık karşılık");
});

test.describe("klavye kısayolları", () => {
  test.skip(({ isMobile }) => isMobile, "klavye masaüstünde");

  test("? kısayol listesini, / aramayı açar", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Shift+Slash");
    await expect(page.getByRole("dialog").getByText("Klavye kısayolları")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Slash");
    await expect(page.getByRole("dialog").getByRole("combobox")).toBeFocused();
  });
});
