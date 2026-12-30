import { expect, test, type Page } from "@playwright/test";

// Anahtarlı form. Normal derlemede kapalıdır; nasıl çalıştırılacağı docs/backend.md içinde.
// Cloudflare ve API taklit edilir, dışarıya istek gitmez.
test.skip(!process.env.FORM_DENEME, "anahtarlı derleme ister");

const FORM = "main:visible #talep-hizmetler";

/** `gecikme` ms sonra onay veren Turnstile; `hata` verilirse onun yerine hata kodu bildirir. `soru`: kutucuk ziyaretçiden tıklama ister. */
async function turnstile(page: Page, { gecikme = 0, hata = "", soru = false } = {}) {
  await page.route("**/challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `window.turnstile = { render(el, o) { window.secenek = o; ${soru ? `o["before-interactive-callback"]();` : ""} setTimeout(() => ${hata ? `o["error-callback"]("${hata}")` : `o.callback("onay")`}, ${gecikme}); return "1"; }, reset() {}, remove() {} };`,
    }),
  );
}

async function yaz(page: Page) {
  await page.goto("/hizmetler");
  await page.waitForLoadState("networkidle");
  const form = page.locator(FORM);
  await form.scrollIntoViewIfNeeded();
  await form.locator("[name=message]").fill("Tabloda yürüttüğümüz işi panele taşımak istiyorum.");
  await form.locator("[name=email]").fill("deneme@example.com");
  return form;
}

test("onay gecikse de tek basışta gönderilir", async ({ page }) => {
  await turnstile(page, { gecikme: 3000 });
  const sent: Record<string, string>[] = [];
  await page.route("**/api/iletisim", (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ json: { ok: true } });
  });
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await expect(form.getByRole("status")).toContainText("Mesajın geldi");
  await expect(form.locator(".sonuc-isareti path")).toHaveAttribute("d", /^M2\.5 8\.5/); // zarf değil, onay işareti
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ token: "onay", email: "deneme@example.com" });
  await expect(form.locator("[name=message]")).toHaveValue("");
});

for (const [ad, hazirla] of [
  ["yüklenemezse", (page: Page) => page.route("**/challenges.cloudflare.com/**", (route) => route.abort())],
  ["alan adını tanımazsa", (page: Page) => turnstile(page, { hata: "110200" })],
] as const) {
  test(`bot kontrolü ${ad} form kilitlenmez, yazılanlar kalır`, async ({ page }) => {
    await hazirla(page);
    const form = await yaz(page);
    await expect(form.getByText("Bot kontrolü yüklenemedi")).toBeVisible();
    await expect(form.getByRole("button", { name: "Gmail'de aç" })).toBeVisible();
    await expect(form.getByRole("button", { name: "E-postayı hazırla" })).toBeEnabled();
    await expect(form.locator("[name=message]")).toHaveValue(/panele taşımak/);
  });
}

test("e-posta servisi hata verirse mesaj silinmez, e-posta bağlantısı çıkar", async ({ page }) => {
  await turnstile(page);
  await page.route("**/api/iletisim", (route) => route.fulfill({ status: 502, json: { error: "gonderilemedi" } }));
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await expect(form.getByRole("alert")).toContainText("Mesaj gitmedi");
  await expect(form.getByRole("link", { name: "E-posta uygulamasıyla gönder" })).toHaveAttribute("href", /^mailto:/);
  await expect(form.locator("[name=message]")).toHaveValue(/panele taşımak/);
});

/** Gelen istekleri sayan, hep başarılı dönen API */
async function api(page: Page) {
  const sent: Record<string, string>[] = [];
  await page.route("**/api/iletisim", (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ json: { ok: true } });
  });
  return sent;
}

test("onay beklenirken alanlar kilitlidir", async ({ page }) => {
  await turnstile(page, { gecikme: 60_000 });
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await expect(form.getByRole("button", { name: "Gönderiliyor…" })).toBeDisabled();
  await expect(form.locator("[inert] [name=message]")).toHaveCount(1);
});

test("onay beklenirken başka sayfaya geçilirse mesaj yine gider", async ({ page, isMobile }) => {
  test.skip(isMobile, "menü bağlantısı telefonda kapalı");
  await turnstile(page, { gecikme: 5000 });
  const sent = await api(page);
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await page.locator('header a[href="/projeler"]').first().click();
  await expect(page).toHaveURL(/\/projeler$/);
  await expect.poll(() => sent.length, { timeout: 10_000 }).toBe(1);
  expect(sent[0].message).toContain("panele taşımak");
});

test("kutucuk tıklama isterken süre dolmaz", async ({ page }) => {
  await page.clock.install();
  await turnstile(page, { gecikme: 600_000, soru: true });
  const form = await yaz(page);
  await expect.poll(() => page.evaluate(() => "secenek" in window)).toBe(true);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await page.clock.runFor(40_000);
  await expect(form.getByText("Bot kontrolü yüklenemedi")).toHaveCount(0);
  await expect(form.getByRole("button", { name: "Gönderiliyor…" })).toBeVisible();
});

test("onay hiç gelmezse 15 saniye sonra e-posta yolu açılır", async ({ page }) => {
  await page.clock.install();
  await turnstile(page, { gecikme: 600_000 });
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await page.clock.runFor(16_000);
  await expect(form.getByText("Bot kontrolü yüklenemedi")).toBeVisible();
  await expect(form.getByRole("button", { name: "E-postayı hazırla" })).toBeEnabled();
});

test("gönderdikten sonra bot kontrolü bozulursa 'mesajın geldi' yazısı kalır", async ({ page }) => {
  await turnstile(page);
  await api(page);
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await expect(form.getByText("Mesajın geldi")).toBeVisible();
  await page.evaluate(() => (window as unknown as { secenek: Record<string, (code: string) => void> }).secenek["error-callback"]("110200"));
  await expect(form.getByRole("button", { name: "E-postayı hazırla" })).toBeVisible();
  await expect(form.getByText("Mesajın geldi")).toBeVisible();
  await expect(form.getByText("Bot kontrolü yüklenemedi")).toHaveCount(0);
});

test("betik bir sayfada yüklenemediyse sonraki sayfanın formu da e-posta yolunu gösterir", async ({ page }) => {
  await page.route("**/challenges.cloudflare.com/**", (route) => route.abort());
  const form = await yaz(page);
  await expect(form.getByText("Bot kontrolü yüklenemedi")).toBeVisible();
  await page.locator('main:visible a[href="/hizmetler/otomasyon"]').first().click();
  await expect(page).toHaveURL(/otomasyon$/);
  const next = page.locator("main:visible form").last();
  await next.scrollIntoViewIfNeeded();
  await expect(next.getByText("Bot kontrolü yüklenemedi")).toBeVisible();
});

test("sunucu onayı kabul etmezse de e-posta, Gmail ve kopyala yolları çıkar", async ({ page }) => {
  await turnstile(page);
  await page.route("**/api/iletisim", (route) => route.fulfill({ status: 400, json: { error: "dogrulanamadi" } }));
  const form = await yaz(page);
  await form.getByRole("button", { name: "Gönder", exact: true }).click();
  await expect(form.getByRole("alert")).toContainText("Doğrulama tamamlanmadı");
  await expect(form.getByRole("link", { name: "E-posta uygulamasıyla gönder" })).toBeVisible();
  await expect(form.getByRole("button", { name: "Gmail'de aç" })).toBeVisible();
  await expect(form.getByRole("button", { name: "Mesajı kopyala" })).toBeVisible();
});
