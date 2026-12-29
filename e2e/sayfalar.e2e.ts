import { expect, test } from "@playwright/test";
import { allPages } from "@/lib/pages";

// Sitedeki her sayfa iki dilde: açılıyor mu, dili doğru mu, tek h1 var mı, taşma, konsol hatası ve uyarısı yok mu.
const pages = allPages().flatMap((page) => [
  { path: page.tr, lang: "tr" },
  { path: page.en, lang: "en" },
]);

for (const { path, lang } of pages) {
  test(`sayfa ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => ["error", "warning"].includes(message.type()) && errors.push(message.text()));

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

test("her sayfa türünün kendi paylaşım görseli var", async ({ page, request }) => {
  const pages = ["/hizmetler", "/hizmetler/otomasyon", "/hakkimda", "/ozgecmis", "/araclar", "/projeler", "/yazilar", "/en", "/en/services/automation", "/en/tools"];
  const seen = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const image = (await page.locator('meta[property="og:image"]').getAttribute("content"))!;
    expect(new URL(image).pathname, path).not.toBe("/opengraph-image");
    const res = await request.get(new URL(image).pathname + new URL(image).search);
    expect(res.status(), image).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
    seen.add(new URL(image).pathname);
  }
  expect(seen.size).toBe(pages.length);
});

test("özgeçmiş A4'te tek sayfa, güncelleme tarihli", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "PDF yalnızca Chromium'da");
  for (const path of ["/ozgecmis", "/en/resume"]) {
    await page.goto(path);
    await expect(page.locator("main:visible")).toContainText(path === "/ozgecmis" ? "Son güncelleme:" : "Last updated:");
    await page.emulateMedia({ media: "print" });
    // Yazı ölçüsü işletim sistemine göre birkaç piksel oynar: sonda 32 px pay kalmalı
    await page.evaluate(() => document.querySelector("main")!.insertAdjacentHTML("beforeend", '<div style="height:32px"></div>'));
    const pdf = (await page.pdf({ format: "A4", printBackground: true })).toString("latin1");
    expect(pdf.match(/\/Type\s*\/Page[^s]/g)?.length, path).toBe(1);
  }
});

test("girişte özgeçmiş ve GitHub bağlantısı", async ({ page }) => {
  await page.goto("/");
  const line = page.locator("main:visible section").first();
  await expect(line.getByRole("link", { name: "Özgeçmiş" })).toHaveAttribute("href", "/ozgecmis");
  await expect(line.getByRole("link", { name: "GitHub" }).first()).toHaveAttribute("href", /github\.com\/salihoglueyup/);
});

test("bilinmeyen adres 404 döner", async ({ page }) => {
  expect((await page.goto("/olmayan-sayfa"))?.status()).toBe(404);
  expect((await page.goto("/en/projects/olmayan"))?.status()).toBe(404);
});

test("İngilizce bilinmeyen adres İngilizce 404 gösterir, JavaScript olmadan da", async ({ page, request }) => {
  for (const path of ["/en/olmayan-sayfa", "/en/blog/olmayan", "/en/about/x", "/en/blogx", "/en/blog/x/y", "/en/projects-x"]) {
    expect((await page.goto(path))?.status(), path).toBe(404);
    await expect(page.locator("html"), path).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The page you are looking for was not found.");
    const html = await (await request.get(path)).text();
    expect(html, path).toContain("The page you are looking for was not found.");
  }
  // Markdown sürümlerinin kendi düz metin 404'ü
  const md = await request.get("/en/olmayan.md");
  expect(md.status()).toBe(404);
  expect(md.headers()["content-type"]).not.toContain("html");
  // Gerçek İngilizce sayfalar etkilenmez
  for (const path of ["/en/about", "/en/services", "/en/rss.xml", "/en/llms.txt", "/en/about.md"]) expect((await request.get(path)).status(), path).toBe(200);
});

test("İngilizce yazı ve projelerin eski adresleri yenisine gider", async ({ page, request }) => {
  for (const [from, to] of [
    ["/en/blog/rag-belge-asistani", "/en/blog/rag-document-assistant"],
    ["/en/projects/universite-bilgi-sistemi", "/en/projects/university-information-system"],
    ["/en/blog/rag-belge-asistani.md", "/en/blog/rag-document-assistant.md"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers().location, from).toBe(to);
  }
  await page.goto("/yazilar/rag-belge-asistani");
  await page.locator("footer a[hreflang]").click();
  await expect(page).toHaveURL(/\/en\/blog\/rag-document-assistant$/);
});
