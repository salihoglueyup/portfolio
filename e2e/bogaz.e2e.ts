import { expect, test } from "@playwright/test";

// Girişteki kâğıttan Boğaz (components/ui/BogazFilmi.tsx): koyu temada film bir kez oynar, açık temada hiç inmez.
const film = (page: import("@playwright/test").Page) =>
  page.locator(".bogaz video").evaluate((video: HTMLVideoElement) => ({ src: video.getAttribute("src"), loop: video.loop, muted: video.muted }));

test("koyu temada film bir kez oynar, durdurulur ve yeniden oynatılır", async ({ page, isMobile }) => {
  await page.goto("/");
  const dugme = page.locator(".bogaz-dugme");
  await expect(dugme).toHaveText("Durdur");
  expect(await film(page)).toEqual({ src: `/sahne/v1/aksam${isMobile ? "-dar" : ""}.mp4`, loop: false, muted: true });
  await dugme.click();
  await expect(dugme).toHaveText("Devam et");
  await dugme.click();
  await expect(dugme).toHaveText("Yeniden oynat", { timeout: 15_000 });
  await dugme.click();
  await expect(dugme).toHaveText("Durdur");
});

test("ilk kare önceden istenir, ekrana uymayan görsel inmez", async ({ page, isMobile }) => {
  const inen: string[] = [];
  page.on("request", (request) => /aksam-ilk.*\.webp/.test(request.url()) && inen.push(new URL(request.url()).pathname));
  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator('head link[rel="preload"][href*="aksam-ilk"]')).toHaveCount(2);
  expect(inen).toEqual([`/sahne/v1/aksam-ilk${isMobile ? "-dar" : ""}.webp`]);
});

test("açık temada film inmez, koyuya geçince ışıklar yanar", async ({ page, isMobile }) => {
  test.skip(isMobile, "tema düğmesi telefonda menünün içinde");
  const inen: string[] = [];
  page.on("request", (request) => request.url().endsWith(".mp4") && inen.push(request.url()));
  await page.addInitScript(() => localStorage.setItem("tema", "light"));
  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator(".bogaz-gorsel")).toHaveCSS("background-image", /gunduz\.webp/);
  await page.waitForTimeout(500);
  expect(inen).toEqual([]);
  await page.getByRole("button", { name: /tema/i }).first().click();
  await expect(page.locator(".bogaz-dugme")).toHaveText("Durdur");
});

test("hareket azaltmada film ve düğme yok, ışıkları yanmış kare durur", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator(".bogaz-gorsel")).toHaveCSS("background-image", /aksam-son/);
  expect((await film(page)).src).toBeNull();
  await expect(page.locator(".bogaz-dugme")).toHaveCount(0);
});

test("film açılamazsa son kare görünür", async ({ page }) => {
  await page.route("**/*.mp4", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator(".bogaz")).toHaveAttribute("data-kare", "son");
  await expect(page.locator(".bogaz-dugme")).toHaveCount(0);
});

test("kısa ekranda da film başlar", async ({ page, isMobile }) => {
  test.skip(isMobile, "ekran boyu elle veriliyor");
  await page.setViewportSize({ width: 740, height: 360 });
  await page.goto("/");
  await expect(page.locator(".bogaz-dugme")).toHaveText("Durdur");
});

test("film yarıdayken çıkıp dönünce yarım kare değil son kare durur", async ({ page, isMobile }) => {
  test.skip(isMobile, "menü bağlantıları telefonda pencerenin içinde");
  await page.goto("/");
  await expect(page.locator(".bogaz-dugme")).toHaveText("Durdur");
  await page.locator("header").getByRole("link", { name: "Projeler" }).click();
  await expect(page).toHaveURL(/\/projeler$/);
  await page.locator("header").getByRole("link", { name: /Eyüp Zeki/ }).click();
  await expect(page.locator(".bogaz")).toHaveAttribute("data-kare", "son");
  await expect(page.locator(".bogaz-dugme")).toHaveText("Filmi oynat");
});

test("hareket azaltma kapatılınca film başlar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator(".bogaz-dugme")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".bogaz-dugme")).toHaveText("Durdur");
});
