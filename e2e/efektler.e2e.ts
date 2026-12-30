import { expect, test, type Page } from "@playwright/test";

const ac = (page: Page, path: string) => page.goto(path, { waitUntil: "networkidle" });
/** Öğeyi ekranın üst yarısına getirir */
const goster = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: "instant" }));

test.describe("girişteki harfler", () => {
  test.skip(({ isMobile }) => isMobile, "fare ister");
  const Z = "main:visible .cizim-harf-2";
  /**
   * Üst yüzün en üst, yan yüzlerin en alt noktası. Çizginin noktalarına bakılır: eğilen parçanın çerçevesi kendisinden büyüktür,
   * Firefox çerçeveye çizgi kalınlığını da katar.
   */
  const yer = (page: Page) =>
    page.locator(Z).evaluate((e) => {
      const y = (selector: string) =>
        [...e.querySelectorAll<SVGPathElement>(selector)].flatMap((p) =>
          Array.from({ length: 201 }, (_, i) => p.getPointAtLength((p.getTotalLength() * i) / 200).matrixTransform(p.getScreenCTM()!).y),
        );
      return { ust: Math.min(...y(".cizim-yuz")), alt: Math.max(...y(".cizim-yan path")) };
    });

  test("fareyle yükselir, basınca iner, tabanı yerinden oynamaz", async ({ page }) => {
    await ac(page, "/");
    await page.waitForFunction(() => !document.documentElement.hasAttribute("data-cizim"));
    const once = await yer(page);
    const box = (await page.locator(Z).boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(async () => Math.round(once.ust - (await yer(page)).ust)).toBe(14);
    expect(Math.abs((await yer(page)).alt - once.alt)).toBeLessThan(1);
    await page.mouse.down();
    await expect.poll(async () => Math.round(once.ust - (await yer(page)).ust)).toBe(-12);
    await page.mouse.up();
    await page.mouse.move(5, 5);
    await expect.poll(async () => Math.round(once.ust - (await yer(page)).ust)).toBe(0);
  });

  test("hareket azaltmada yerinden oynamaz", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ac(page, "/");
    const once = await yer(page);
    await page.locator(Z).hover();
    expect(await yer(page)).toEqual(once);
  });
});

test("taralı şerit fareye yakınken aydınlanır, uzaklaşınca söner", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await ac(page, "/");
  const band = page.locator("main:visible .bant").first();
  const isik = () => band.evaluate((e) => Number(getComputedStyle(e, "::after").opacity));
  expect(await isik()).toBe(0);
  await band.scrollIntoViewIfNeeded();
  const box = (await band.boundingBox())!;
  await page.mouse.move(500, box.y - 60);
  await expect.poll(isik).toBe(1);
  await page.mouse.move(500, box.y - 400);
  await expect.poll(isik).toBe(0);
});

test.describe("katkı tablosu", () => {
  test("bir kez dolar ve tam görünür", async ({ page }) => {
    await ac(page, "/");
    const tablo = page.locator("main:visible .katki-kaydir");
    await expect(tablo).toHaveAttribute("data-ciz", "bekle");
    await goster(page, "main:visible .katki-kaydir");
    await expect(tablo).toHaveAttribute("data-ciz", "bitti");
    expect(await page.locator("main:visible .katki-dolu").evaluate((e) => getComputedStyle(e).clipPath)).toBe("none");
  });

  test("gelinen ya da dokunulan günün tarihini ve yoğunluğunu yazar", async ({ page, isMobile }) => {
    for (const [path, pattern] of [["/", /^\d{1,2} \p{L}{3} 20\d\d · (katkı yok|az|orta|çok|en çok)$/u], ["/en", /^\d{1,2} \p{L}{3} 20\d\d · (none|low|medium|high|highest)$/u]] as const) {
      await ac(page, path);
      await goster(page, "main:visible .katki-kaydir");
      const imlec = page.locator("main:visible .katki-kaydir .olcu-imleci");
      const box = (await page.locator("main:visible .katki-kaydir").boundingBox())!;
      const [x, y] = [box.x + box.width / 2, box.y + 75];
      // Kaydırma bitmeden gelinirse yazı kaydırmayla kapanır
      await expect(async () => {
        await (isMobile ? page.touchscreen.tap(x, y) : page.mouse.move(x + Math.random(), y));
        await expect(imlec).toHaveAttribute("data-acik", "", { timeout: 500 });
      }).toPass();
      await expect(imlec.locator("text")).toHaveText(pattern);
      await (isMobile ? page.touchscreen.tap(box.x + 40, box.y - 60) : page.mouse.move(x, box.y - 60));
      await expect(imlec).not.toHaveAttribute("data-acik");
    }
  });
});

test("telefonda yazı, tablonun görünen kısmının dışına taşmaz", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await ac(page, "/");
  await goster(page, "main:visible .katki-kaydir");
  const imlec = page.locator("main:visible .katki-kaydir .olcu-imleci");
  const box = (await page.locator("main:visible .katki-kaydir").boundingBox())!;
  for (const pay of [0.04, 0.5, 0.97]) {
    await expect(async () => {
      await page.touchscreen.tap(box.x + box.width * pay, box.y + 75);
      await expect(imlec).toHaveAttribute("data-acik", "", { timeout: 500 });
    }).toPass();
    const yazi = (await imlec.locator("text").boundingBox())!;
    expect(yazi.x, String(pay)).toBeGreaterThanOrEqual(box.x + 20);
    expect(yazi.x + yazi.width, String(pay)).toBeLessThanOrEqual(box.x + box.width);
  }
});

test("proje akışı durak durak çizilir ve tamamlanır", async ({ page }) => {
  await ac(page, "/projeler/univercity");
  const akislar = page.locator("main:visible ol.akis");
  const durum = () => akislar.evaluateAll((all) => all.map((e) => (e as HTMLElement).dataset.ciz));
  await expect.poll(durum).toEqual(["bekle", "bekle"]);
  await goster(page, "main:visible ol.akis");
  await expect.poll(durum).toContain("oynuyor");
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await expect.poll(durum).toEqual(["bitti", "bitti"]);
  const gizli = await akislar.evaluateAll((all) => all.flatMap((e) => [...e.querySelectorAll("li")]).filter((li) => getComputedStyle(li, "::after").scale !== "none").length);
  expect(gizli).toBe(0);
});

test("akışta bir adıma gelince o adıma kadarki yol mavileşir", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await ac(page, "/projeler/univercity");
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  const adimlar = page.locator("main:visible ol.akis").first().locator("li");
  await adimlar.nth(2).hover();
  const accent = await page.evaluate(() => {
    const e = document.body.appendChild(document.createElement("i"));
    e.style.color = "var(--color-accent)";
    const { color } = getComputedStyle(e);
    e.remove();
    return color;
  });
  const cizgi = () => adimlar.evaluateAll((all) => all.map((li) => getComputedStyle(li, "::after").backgroundColor));
  await expect.poll(async () => (await cizgi()).slice(0, 3).map((c) => c === accent)).toEqual([true, true, false]);
});

test("simge satıra gelince yeniden çizilir ve tam kalır", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await ac(page, "/hizmetler");
  const kart = page.locator("main:visible a.group").first();
  const oynayan = () => kart.locator(".simge svg").evaluate((e) => e.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length);
  expect(await oynayan()).toBe(0);
  await kart.hover();
  await expect.poll(oynayan).toBeGreaterThan(0);
  await expect.poll(oynayan).toBe(0);
  expect(await kart.locator(".simge svg > *").first().evaluate((e) => getComputedStyle(e).strokeDasharray)).toBe("none");
});

test.describe("Boğaz'daki vapur", () => {
  const vapur = "main:visible .bogaz g[data-x]";
  const x = (page: Page) => page.locator(vapur).evaluate((e) => Number((e as SVGGElement).dataset.x));

  test("fareyi ya da dokunulan yeri izler, varınca durur", async ({ page, isMobile }) => {
    await ac(page, "/hakkimda");
    const box = (await page.locator("main:visible .bogaz").boundingBox())!;
    const at = [box.x + box.width * 0.7, box.y + box.height * 0.7] as const;
    // Betik hazır olmadan gelen hareket kaybolur; vapur yola çıkana kadar yinelenir
    await expect(async () => {
      await (isMobile ? page.touchscreen.tap(...at) : page.mouse.move(at[0] + Math.random(), at[1]));
      await expect(page.locator(vapur)).toHaveCount(1, { timeout: 400 });
    }).toPass();
    // 768 birimlik çizimin %70'i, vapurun durduğu yerin ortası 237
    await expect.poll(async () => Math.round((await x(page)) / 5), { timeout: 10_000 }).toBe(Math.round((768 * 0.7 - 237) / 5));
    // Yavaşlayarak yanaşır: iki bakış arasında yeri değişmeyene kadar beklenir, sonra da yerinde kaldığına bakılır
    let son = NaN;
    await expect(async () => {
      const once = son;
      son = await x(page);
      expect(son).toBe(once);
    }).toPass({ intervals: [300], timeout: 10_000 });
    await page.waitForTimeout(500);
    expect(await x(page)).toBe(son);
  });

  test("bağlantıyla ilk gelişte yanaşır, geri dönünce yeniden yanaşmaz", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await ac(page, "/");
    await page.locator('header a[href="/hakkimda"]').first().click();
    await expect(page).toHaveURL(/hakkimda$/);
    await expect.poll(() => x(page)).toBeGreaterThan(20);
    await expect.poll(async () => Math.abs(await x(page)), { timeout: 10_000 }).toBeLessThan(1);
    await page.locator('header a[href="/projeler"]').first().click();
    await expect(page).toHaveURL(/projeler$/);
    await page.locator('header a[href="/hakkimda"]').first().click();
    await expect(page).toHaveURL(/hakkimda$/);
    await page.waitForTimeout(300);
    expect(Math.abs(await x(page))).toBeLessThan(1);
  });

  test("yoldayken sayfadan çıkılırsa dönüşte yarı yolda eğik kalmaz", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await ac(page, "/");
    await page.locator('header a[href="/hakkimda"]').first().click();
    await expect.poll(() => x(page)).toBeGreaterThan(20);
    await page.locator('header a[href="/projeler"]').first().click();
    await expect(page).toHaveURL(/projeler$/);
    await page.locator('header a[href="/hakkimda"]').first().click();
    await expect(page.locator(vapur)).toHaveAttribute("transform", "translate(0.0 0) rotate(0.00 237 132)");
  });

  test("hareket azaltma yoldayken açılırsa durur", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await ac(page, "/hakkimda");
    const box = (await page.locator("main:visible .bogaz").boundingBox())!;
    await expect(async () => {
      await page.mouse.move(box.x + box.width * 0.9 + Math.random(), box.y + 80);
      await expect(page.locator(vapur)).toHaveCount(1, { timeout: 400 });
    }).toPass();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(150);
    const durdu = await x(page);
    expect(durdu).toBeLessThan(400);
    await page.waitForTimeout(400);
    expect(await x(page)).toBe(durdu);
    await expect(page.locator(vapur)).toHaveAttribute("transform", /rotate\(0\.00 /);
  });

  test("hareket azaltmada yerinde durur", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ac(page, "/hakkimda");
    await page.locator("main:visible .bogaz").hover();
    await page.waitForTimeout(400);
    await expect(page.locator(vapur)).toHaveCount(0);
  });
});

test("JavaScript kapalıyken ve baskıda tablo, akış ve çizim tamdır", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/projeler/univercity");
  await expect(page.locator("ol.akis[data-ciz]")).toHaveCount(0);
  await page.goto("/");
  await expect(page.locator(".katki-kaydir[data-ciz]")).toHaveCount(0);
  await context.close();
});
