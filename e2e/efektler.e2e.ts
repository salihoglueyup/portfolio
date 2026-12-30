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
      // Telefonda hemen üstte özgeçmiş bağlantısı var: boş yere dokunulur, yoksa sayfa değişir
      await (isMobile ? page.touchscreen.tap(box.x + 40, box.y - 125) : page.mouse.move(x, box.y - 60));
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

test.describe("sayfadan sayfaya", () => {
  /** Her geçişin yönünü ve oynayan parçalarını yazar */
  const izle = (page: Page) =>
    page.addInitScript(() => {
      const w = window as unknown as { gecis: { yon: string; oynayan: string[]; hata?: string }[] };
      w.gecis = [];
      const start = document.startViewTransition?.bind(document) as (o: unknown) => ViewTransition;
      if (!start) return;
      document.startViewTransition = ((o: { types?: string[] }) => {
        const transition = start(o);
        const yon = o.types?.join() || "yok";
        transition.ready.then(
          () => w.gecis.push({ yon, oynayan: document.getAnimations().flatMap((a) => (a.effect as KeyframeEffect).pseudoElement?.match(/view-transition-(.+)/)?.[1] ?? []) }),
          (e) => w.gecis.push({ yon, oynayan: [], hata: String(e) }),
        );
        return transition;
      }) as typeof document.startViewTransition;
    });
  const gecisler = (page: Page) => page.evaluate(() => (window as unknown as { gecis: { yon: string; oynayan: string[]; hata?: string }[] }).gecis);
  /** Kısayol sayfa hazır olunca dinlenir, o yüzden açılana kadar basılır */
  const aramaAc = (page: Page) =>
    expect(async () => {
      await page.keyboard.press("Control+k");
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 500 });
    }).toPass();
  const yonler = async (page: Page) => (await gecisler(page)).map((g) => g.yon);

  for (const [from, to, parca] of [
    ["/hizmetler", "/hizmetler/guvenlik", "simge-hizmet-security"],
    ["/en/services", "/en/services/security", "simge-hizmet-security"],
    ["/projeler", "/projeler/univercity", "simge-proje-univercity"],
    ["/yazilar", "/yazilar/kucuk-isletmede-otomasyon", "yazi-kucuk-isletmede-otomasyon"],
    ["/", "/yazilar/kucuk-isletmede-otomasyon", "yazi-kucuk-isletmede-otomasyon"],
  ]) {
    test(`${from} sayfasında tıklanan satırın parçası ${to} sayfasına taşınır, yalnızca o`, async ({ page }) => {
      await izle(page);
      await ac(page, from);
      await page.locator(`main:visible a[href="${to}"]`).first().click();
      await expect(page).toHaveURL(new RegExp(`${to}$`));
      await expect.poll(async () => (await gecisler(page)).length).toBe(1);
      const [{ yon, oynayan, hata }] = await gecisler(page);
      expect(hata).toBeUndefined();
      expect(yon).toBe("ileri");
      expect(oynayan.filter((n) => /^group\((simge|yazi)-/.test(n))).toEqual([`group(${parca})`]);
    });
  }

  test("telefonda listede olmayan çizim sayfayla birlikte kayar", async ({ page, isMobile }) => {
    test.skip(!isMobile);
    await izle(page);
    await ac(page, "/projeler");
    await page.evaluate(() => {
      const w = window as unknown as { cizim?: string };
      const bak = () => {
        const a = document.getAnimations().find((a) => (a.effect as KeyframeEffect).pseudoElement === "::view-transition-new(cizim-univercity)");
        if (a) w.cizim = (a as CSSAnimation).animationName;
        else requestAnimationFrame(bak);
      };
      bak();
    });
    await page.locator('main:visible a[href="/projeler/univercity"]').first().click();
    await expect.poll(() => page.evaluate(() => (window as unknown as { cizim?: string }).cizim)).toBe("sayfa-gir");
  });

  test("yeni sayfada görünen eşi olmayan başlık birden kaybolmaz, sayfasıyla birlikte çıkar", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await izle(page);
    await ac(page, "/yazilar/kucuk-isletmede-otomasyon");
    await page.locator("main:visible").getByRole("link", { name: "Ana sayfa" }).click();
    await expect.poll(() => yonler(page)).toEqual(["geri"]);
    expect((await gecisler(page))[0].oynayan).toContain("old(yazi-kucuk-isletmede-otomasyon)");
  });

  test("telefon menüsünden ve aramadan gidilince geçiş yarıda kesilmez", async ({ page, isMobile }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { sure?: number };
      const start = document.startViewTransition?.bind(document) as (o: unknown) => ViewTransition;
      if (!start) return;
      document.startViewTransition = ((o: unknown) => {
        const transition = start(o);
        transition.ready.then(async () => {
          const t = performance.now();
          await transition.finished;
          w.sure = performance.now() - t;
        });
        return transition;
      }) as typeof document.startViewTransition;
    });
    await ac(page, "/yazilar/kucuk-isletmede-otomasyon");
    if (isMobile) {
      await page.getByRole("button", { name: "Menüyü aç" }).click();
      await page.getByRole("dialog").getByRole("link", { name: "Yazılar", exact: true }).click();
    } else {
      await aramaAc(page);
      await page.getByRole("dialog").getByRole("combobox").fill("Yazılar");
      await page.keyboard.press("Enter");
    }
    await expect(page).toHaveURL(/\/yazilar$/);
    // Gelen sayfa 400 ms sürer
    await expect.poll(() => page.evaluate(() => (window as unknown as { sure?: number }).sure ?? 0)).toBeGreaterThan(380);
  });

  test("hareket azaltmada hiçbir parça oynamaz", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await izle(page);
    await ac(page, "/hizmetler");
    await page.locator('main:visible a[href="/hizmetler/guvenlik"]').first().click();
    await expect(page).toHaveURL(/guvenlik$/);
    await expect.poll(async () => (await gecisler(page)).length).toBe(1);
    // Kökü React kendisi gizler, görünen bir hareket değildir
    expect((await gecisler(page))[0].oynayan.filter((n) => !n.endsWith("(root)"))).toEqual([]);
  });

  test("arama ve alt menü de menüdeki sıraya göre kayar, sayfanın kendi bölümüne giderken kaymaz", async ({ page }) => {
    await izle(page);
    await ac(page, "/hakkimda");
    await page.getByRole("contentinfo").getByRole("link", { name: "Araçlar" }).click();
    await expect(page).toHaveURL(/araclar$/);
    await expect.poll(() => yonler(page)).toEqual(["ileri"]);
    await aramaAc(page);
    await page.getByRole("dialog").getByRole("combobox").fill("Hizmetler");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/hizmetler$/);
    await expect.poll(() => yonler(page)).toEqual(["ileri", "geri"]);

    await ac(page, "/");
    await aramaAc(page);
    await page.getByRole("dialog").getByRole("combobox").fill("İletişim");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#iletisim$/);
    await page.waitForTimeout(400);
    expect((await gecisler(page)).flatMap((g) => g.oynayan).filter((n) => !n.endsWith("(root)"))).toEqual([]);
  });

  test("telefon menüsünde sağdaki sayfaya ileri, soldakine geri gidilir", async ({ page, isMobile }) => {
    test.skip(!isMobile);
    await izle(page);
    await ac(page, "/projeler");
    for (const name of ["Yazılar", "Hizmetler"]) {
      await page.getByRole("button", { name: "Menüyü aç" }).click();
      await page.getByRole("dialog").getByRole("link", { name, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toBeVisible();
      await expect(page.getByRole("dialog")).toBeHidden();
      await page.waitForTimeout(700);
    }
    expect(await yonler(page)).toEqual(["ileri", "geri"]);
  });

  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    test(`dil değişince sayfa ${reducedMotion === "reduce" ? "hareket azaltmada doğrudan açılır" : "yumuşayarak döner"}`, async ({ page, isMobile }) => {
      test.skip(isMobile);
      await page.emulateMedia({ reducedMotion });
      await page.addInitScript(() => addEventListener("pagereveal", (e) => ((window as unknown as { yumusak: boolean }).yumusak = !!e.viewTransition)));
      await ac(page, "/hizmetler");
      test.skip(!(await page.evaluate(() => "onpagereveal" in window)), "tarayıcı desteklemiyor");
      await page.getByRole("banner").getByRole("link", { name: /EN$/ }).click();
      await expect(page).toHaveURL(/\/en\/services$/);
      await expect.poll(() => page.evaluate(() => (window as unknown as { yumusak?: boolean }).yumusak)).toBe(reducedMotion !== "reduce");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }
});

test.describe("yaptığına karşılık", () => {
  const adlar = (page: Page, desen: string) =>
    page.evaluate((d) => document.getAnimations().filter((a) => new RegExp(d).test(a.id || (a as CSSAnimation).animationName)).length, desen);

  test("hesabın cetveli bir kişinin yılını gösterir, aşınca taralı olur; sayılar beklemez", async ({ page }) => {
    await ac(page, "/araclar");
    const arac = page.locator("main:visible #otomasyon");
    const dolu = () => arac.locator(".hafta-dolgu").evaluate((e) => new DOMMatrix(e.style.transform).a);
    await expect(arac).toContainText("Bir kişinin çalışma yılından 1,9 hafta");
    expect(await dolu()).toBeCloseTo(9.583 / 5 / 46, 3);
    const [kez, dakika, kisi] = await arac.getByRole("slider").all();
    await kez.fill("30");
    await dakika.fill("40");
    await expect(arac).toContainText("Bir kişinin çalışma yılından 23 hafta");
    expect(await dolu()).toBeCloseTo(0.5, 5);
    await kisi.fill("3");
    await expect(arac).toContainText("Bir kişinin çalışma yılından fazla");
    expect(await dolu()).toBe(1);
    await expect(arac.locator(".hafta-dolgu")).toHaveClass(/iki-kume/);
  });

  test("cetvel baskıda dolu çıkar, yüksek karşıtlıkta cümlesi okunur", async ({ page }) => {
    await page.emulateMedia({ media: "print" });
    await ac(page, "/araclar");
    const arac = page.locator("main:visible #otomasyon");
    await expect(arac.locator(".hafta-dolgu")).toHaveCSS("print-color-adjust", "exact");
    await page.emulateMedia({ media: "screen", forcedColors: "active", colorScheme: "dark" });
    const cumle = arac.getByText("Bir kişinin çalışma yılından").filter({ visible: true }).last();
    const zemin = await page.evaluate(() => {
      const e = document.body.appendChild(Object.assign(document.createElement("i"), { style: "color:CanvasText" }));
      const renk = getComputedStyle(e).color;
      e.remove();
      return renk;
    });
    await expect(cumle).toHaveCSS("color", zemin);
  });

  test("konu seçince kalan satırlar yerine kayar, art arda seçilince yerinde biter", async ({ page }) => {
    await ac(page, "/projeler");
    const konu = (name: RegExp) => page.locator("main:visible").getByRole("group").getByRole("button", { name });
    // İlk karede satır, seçimden önce göründüğü yerdedir
    const fark = await page.evaluate(async () => {
      const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length)!;
      const satir = main.querySelector('a[href="/projeler/univercity"]')!.closest("li")!;
      const once = satir.getBoundingClientRect().top;
      const dugme = [...main.querySelectorAll<HTMLElement>("[role=group] button")].find((b) => b.textContent!.startsWith("Yapay"))!;
      dugme.click();
      await new Promise(requestAnimationFrame);
      const hareket = satir.getAnimations().find((a) => a.id === "kayma")!;
      hareket.currentTime = 0;
      const ilk = satir.getBoundingClientRect().top;
      hareket.play();
      return Math.abs(ilk - once);
    });
    expect(fark).toBeLessThan(2);
    await konu(/^Web/).click();
    await konu(/^Tümü/).click();
    await expect.poll(() => adlar(page, "^kayma$")).toBe(0);
    await expect(page.locator('main:visible li.satir:has(a[href^="/projeler/"])')).toHaveCount(7);
    const ust = await page.locator('main:visible li.satir:has(a[href^="/projeler/"])').evaluateAll((l) => l.map((e) => Math.round(e.getBoundingClientRect().top)));
    expect(ust).toEqual([...ust].sort((a, b) => a - b));
    expect(await page.locator('main:visible li.satir:has(a[href^="/projeler/"])').evaluateAll((l) => l.every((e) => getComputedStyle(e).translate === "none"))).toBe(true);
  });

  test("işlerin sırası değişince satırlar yer değiştirir", async ({ page }) => {
    await ac(page, "/araclar");
    const arac = page.locator("main:visible #ilkIs");
    const isler = arac.getByLabel("Ne yapılıyor");
    await isler.nth(0).fill("Rapor");
    await isler.nth(1).fill("Stok");
    await expect(arac.locator("ol").last().locator("li").first()).toContainText("Rapor");
    await arac.getByLabel("Haftada kaç kez").nth(1).fill("50");
    await expect(arac.locator("ol").last().locator("li").first()).toContainText("Stok");
    await expect.poll(() => adlar(page, "^kayma$")).toBe(0);
    // Son iş silinince liste sayfada yukarı kayar ama kalanların sırası aynıdır: satır oynamaz, yazı bir an bile kaybolmaz
    await arac.getByRole("button", { name: "İş ekle" }).click();
    await isler.nth(2).fill("Fatura");
    await expect(arac.locator("ol").last().locator("li")).toHaveCount(3);
    await expect.poll(() => adlar(page, "^kayma$")).toBe(0);
    await arac.locator("ol").last().scrollIntoViewIfNeeded(); // ekran dışındaki satır zaten oynatılmaz
    const oynayan = await arac.getByRole("button", { name: /Sil/ }).last().evaluate(async (e: HTMLElement) => {
      e.click();
      await new Promise(requestAnimationFrame);
      return document.getAnimations().filter((a) => a.id === "kayma").length;
    });
    expect(oynayan).toBe(0);
    await expect(arac.locator("ol").last().locator("li")).toHaveCount(2);
    // Baştaki iş silinince kalan satır kısalan listenin altından gelir ama ilk karede de görünür
    const gorunen = await arac.getByRole("button", { name: /Sil/ }).first().evaluate(async (e: HTMLElement) => {
      e.click();
      await new Promise(requestAnimationFrame);
      for (const a of document.getAnimations()) if (a.id === "kayma") a.currentTime = 0;
      const listeler = [...document.querySelectorAll("#ilkIs ol")].filter((l) => l.getClientRects().length);
      const liste = listeler[listeler.length - 1];
      const [l, s] = [liste, liste.children[0]].map((x) => x.getBoundingClientRect());
      return { satir: liste.children.length, oran: (Math.min(l.bottom, s.bottom) - Math.max(l.top, s.top)) / s.height };
    });
    expect(gorunen.satir).toBe(1);
    expect(gorunen.oran).toBeGreaterThan(0.45);
  });

  test("belge demosu açılışta durur, soru seçince iz bir kez çizilir, geri gelince yeniden oynamaz", async ({ page }) => {
    await ac(page, "/hizmetler/yapay-zeka-ve-rag");
    const demo = page.locator("main:visible #kaynak");
    await expect(demo.locator(".iz").first()).toHaveCSS("background-size", /^100% 2px/);
    await expect(page.locator("main:visible [data-iz]")).toHaveCount(0);
    // Tıklamayla aynı anda sayılır: yüklü bilgisayarda kısa çizgiler sonraki adıma kadar bitebilir
    const izler = await demo.getByRole("radio", { name: "Yıllık izin kaç gün?" }).evaluate(async (e: HTMLElement) => {
      e.click();
      await new Promise(requestAnimationFrame);
      return document.getAnimations().filter((a) => /^iz/.test((a as CSSAnimation).animationName)).map((a) => Number(a.effect!.getComputedTiming().endTime));
    });
    expect(izler.length).toBeGreaterThan(3);
    expect(Math.max(...izler)).toBeLessThanOrEqual(800);
    await expect(demo.locator(".bilgi").first()).toContainText("İzin yönetmeliği");
    await expect.poll(() => adlar(page, "^iz")).toBe(0);
    // Seçer seçmez basılırsa kâğıda yarım çizim çıkmaz
    await page.emulateMedia({ media: "print" });
    expect(await demo.locator(".iz-secilen").evaluate((e) => getComputedStyle(e, "::before").animationDuration)).toBe("0s");
    await page.emulateMedia({ media: "screen" });
    // Sayfa içi bağlantıyla: `goto` sayfayı baştan yükler, saklanan sayfa hiç denenmemiş olur
    await page.locator('main:visible a[href="/hizmetler"]').first().click();
    await page.waitForURL(/\/hizmetler$/);
    await page.goBack();
    await expect(demo).toBeVisible();
    await expect(page.locator("main:visible [data-iz]")).toHaveCount(0);
    expect(await adlar(page, "^iz")).toBe(0);
  });

  test("hazır cümle dolan alanı gösterir, iz kalmaz; e-postaya bırakılınca zarf çizilir", async ({ page }) => {
    await page.addInitScript(() => addEventListener("animationstart", (e) => ((window as unknown as { dolan: string[] }).dolan ??= []).push(`${e.animationName} ${(e.target as HTMLInputElement).name ?? ""}`)));
    await ac(page, "/hizmetler");
    const form = page.locator("main:visible form");
    await form.getByRole("group").first().getByRole("button").first().click();
    const dolan = () => page.evaluate(() => ((window as unknown as { dolan?: string[] }).dolan ?? []).filter((a) => /^(doldu|sonuc)/.test(a)));
    await expect.poll(dolan).toContain("doldu message");
    expect(await dolan()).toContain("doldu service");
    await expect(form.locator("[data-doldu]")).toHaveCount(0);
    await expect(form.locator(".sonuc-isareti")).toHaveCount(0);
    // Aynı cümle ikinci kez basılınca değişen bir şey yoktur
    await form.getByRole("group").first().getByRole("button").first().click();
    await page.waitForTimeout(300);
    expect((await dolan()).length).toBe(2);
    await form.getByRole("textbox", { name: "Ne yapmak istiyorsun?" }).fill("Haftalık raporu elle hazırlıyoruz, bunu otomatikleştirmek istiyoruz.");
    await form.evaluate((f: HTMLFormElement) => f.requestSubmit());
    await expect(form.locator(".sonuc-isareti")).toBeVisible();
    await expect.poll(async () => (await dolan()).filter((a) => a.startsWith("sonuc")).length).toBe(1);
  });

  test("hareket azaltmada satır kaymaz, iz ve işaret tam görünür", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ac(page, "/projeler");
    await page.locator("main:visible").getByRole("group").getByRole("button", { name: /^Yapay/ }).click();
    expect(await adlar(page, "^kayma$")).toBe(0);
    await ac(page, "/hizmetler/yapay-zeka-ve-rag");
    await page.locator("main:visible #kaynak").getByRole("radio", { name: "Yıllık izin kaç gün?" }).check();
    expect(await adlar(page, "^iz")).toBe(0);
    await expect(page.locator("main:visible #kaynak .iz").first()).toHaveCSS("background-size", /^100% 2px/);
    await ac(page, "/hizmetler");
    const form = page.locator("main:visible form");
    await form.getByRole("group").first().getByRole("button").first().click();
    await page.waitForTimeout(300);
    await expect(form.locator("[data-doldu]")).toHaveCount(0);
    await form.evaluate((f: HTMLFormElement) => f.requestSubmit());
    await expect(form.locator(".sonuc-isareti path")).toHaveCSS("animation-name", "none");
    await expect(form.locator(".sonuc-isareti path")).toHaveCSS("stroke-dasharray", "none");
  });
});

test.describe("kendini çizen parçalar", () => {
  const durumlar = (page: Page, sel: string) => page.locator(`main:visible ${sel}`).evaluateAll((all) => all.map((e) => (e as HTMLElement).dataset.ciz));

  test("senaryo oku görününce bir kez çizilir, dönünce yeniden oynamaz; hizmetin kendi sayfasında durağandır", async ({ page, isMobile }) => {
    await ac(page, "/hizmetler");
    const ok = page.locator("main:visible .senaryo-hat");
    await expect(ok).toHaveCount(4);
    if (isMobile) {
      // Yazılar alt alta: ok yok, gizli öğe de beklemede kalmaz
      await expect(ok.first()).toBeHidden();
      expect(await durumlar(page, ".senaryo-hat")).toEqual([undefined, undefined, undefined, undefined]);
      return;
    }
    expect(await durumlar(page, ".senaryo-hat")).toEqual(["bekle", "bekle", "bekle", "bekle"]);
    await expect(ok.first()).toHaveCSS("visibility", "hidden");
    await expect(page.locator("main:visible #senaryolar dt").first()).toHaveCSS("visibility", "visible");
    await goster(page, "main:visible .senaryo-hat");
    await expect.poll(() => durumlar(page, ".senaryo-hat").then((d) => d[0])).toBe("bitti");
    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    await expect.poll(() => durumlar(page, ".senaryo-hat")).toEqual(["bitti", "bitti", "bitti", "bitti"]);
    // Yüksek karşıtlıkta zemin düşer, okun gövdesi kenarlık olduğu için kalır
    await page.emulateMedia({ forcedColors: "active" });
    expect(await ok.first().evaluate((e) => getComputedStyle(e, "::before").borderTopWidth)).toBe("1px");
    await page.emulateMedia({ forcedColors: "none" });
    // Ok "Bugün"ün bitiminden "Sonrasında"nın hemen önüne uzanır
    const [bas, son, hedef] = await ok.first().evaluate((e) => {
      const kutu = e.getBoundingClientRect();
      const sonraki = e.closest("dl")!.querySelectorAll("dt")[1].getBoundingClientRect();
      return [kutu.left, kutu.right, sonraki.left];
    });
    expect(son - bas).toBeGreaterThan(100);
    expect(hedef - son).toBeGreaterThan(4);
    expect(hedef - son).toBeLessThan(24);
    await page.getByRole("banner").getByRole("link", { name: "Projeler" }).click();
    await page.waitForURL("**/projeler");
    await page.goBack();
    await expect(ok.first()).toBeVisible();
    expect(await durumlar(page, ".senaryo-hat")).toEqual(["bitti", "bitti", "bitti", "bitti"]);
    await page.goto("/hizmetler/otomasyon", { waitUntil: "networkidle" });
    await expect(page.locator("main:visible .senaryo-hat")).toHaveCount(1);
    await expect(page.locator("main:visible .senaryo-hat[data-ciz]")).toHaveCount(0);
  });

  test("merkez şemasında önce parçalar uygulamaya, sonra uygulama dışarıya bağlanır", async ({ page, isMobile }) => {
    await ac(page, "/projeler/axiar-one");
    expect(await durumlar(page, ".merkez-hat")).toEqual(["bekle", "bekle"]);
    await expect(page.locator("main:visible .merkez-hat").first()).toHaveCSS("visibility", "hidden");
    const biten = page.evaluate(
      () =>
        new Promise<[number, number][]>((coz) => {
          const log: [number, number][] = [];
          const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length)!;
          const hatlar = [...main.querySelectorAll<HTMLElement>(".merkez-hat")];
          main.addEventListener("animationend", (e) => {
            const i = hatlar.indexOf(e.target as HTMLElement);
            if (i >= 0) log.push([i, e.elapsedTime * 1000 + (parseFloat(getComputedStyle(hatlar[i]).animationDelay) || 0) * 1000]);
            if (log.length === 2) coz(log);
          }, true);
          hatlar[0].scrollIntoView({ block: "center", behavior: "instant" });
        }),
    );
    const log = await biten;
    expect(log.map(([i]) => i)).toEqual([0, 1]);
    expect(log[1][1]).toBeGreaterThan(1000); // gecikmesi yarıda sıfırlanmaz, çizgi sona atlamaz
    await expect.poll(() => durumlar(page, ".merkez-hat")).toEqual(["bitti", "bitti"]);
    await expect(page.locator("main:visible .merkez-hat").first()).toHaveCSS("clip-path", "none");
    // Alt alta dizilişte çizgi kenarlıktır, yüksek karşıtlıkta kaybolmaz; genişte SVG çizer
    await page.emulateMedia({ forcedColors: "active" });
    await expect(page.locator("main:visible .merkez-hat").first()).toHaveCSS("border-left-width", isMobile ? "1px" : "0px");
  });

  test("öne çıkan yazının şekli satıra gelince sırayla oynar, telefonda gösterilmez", async ({ page, isMobile }) => {
    await ac(page, "/yazilar");
    const sekil = page.locator("main:visible .kart-cizimi");
    await expect(sekil).toHaveCount(1);
    if (isMobile) return void (await expect(sekil).toBeHidden());
    await expect(sekil).toHaveAttribute("data-durum", "bitti");
    const satir = page.locator('main:visible a[href="/yazilar/cyberguard-olcum-hatasi"]').first();
    const kutu = (await satir.boundingBox())!;
    // Çizim başladığı anda okunur: yüklü bilgisayarda ilk adım sonraki okumaya kadar bitebilir
    await sekil.evaluate((e: HTMLElement) => {
      new MutationObserver((_, o) => {
        if (e.dataset.durum !== "oynuyor") return;
        o.disconnect();
        (window as unknown as { gecikme: number[] }).gecikme = [...e.querySelectorAll("[data-adim]")].map((x) => Number(x.getAnimations()[0]?.effect?.getTiming().delay ?? -1));
      }).observe(e, { attributeFilter: ["data-durum"] });
    });
    await page.mouse.move(kutu.x + 40, kutu.y + 20);
    await page.mouse.move(kutu.x + 60, kutu.y + 30, { steps: 4 });
    const gecikme = (await (await page.waitForFunction(() => (window as unknown as { gecikme?: number[] }).gecikme)).jsonValue())!;
    expect(gecikme[0]).toBeGreaterThanOrEqual(0);
    expect(gecikme[1]).toBeGreaterThan(gecikme[0]);
    expect(gecikme[2]).toBeGreaterThan(gecikme[1]);
    // Yazılar beklemez, adımların içinde değildir
    await expect(sekil.locator("text[data-adim], [data-adim] text")).toHaveCount(0);
    await expect(sekil).toHaveAttribute("data-durum", "bitti");
    expect(await sekil.locator("[data-adim]").evaluateAll((all) => all.map((e) => getComputedStyle(e).opacity))).toEqual(["1", "1", "1"]);
  });

  test("deneyim çizgisi kayıt kayıt iner, uzun ekranda görünmeyen kayıttan başlar", async ({ page, isMobile }) => {
    await ac(page, "/ozgecmis");
    expect(await durumlar(page, ".deneyim > li")).toEqual(Array(5).fill("bekle"));
    const kayitlar = page.locator("main:visible .deneyim > li");
    expect(await kayitlar.first().evaluate((e) => getComputedStyle(e, "::before").scale)).toBe("1 0");
    await page.evaluate(() => {
      const w = window as unknown as { sira: number[] };
      w.sira = [];
      const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length)!;
      main.querySelectorAll<HTMLElement>(".deneyim > li").forEach((e, i) => new MutationObserver(() => e.dataset.ciz === "oynuyor" && w.sira.push(i)).observe(e, { attributeFilter: ["data-ciz"] }));
    });
    for (const i of [0, 2, 4]) {
      await kayitlar.nth(i).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      // Telefonda son kayda inince ilki ekrandan çıkar: çizilmeye başlaması beklenir
      if (i === 0) await expect.poll(() => durumlar(page, ".deneyim > li").then((d) => d[0])).not.toBe("bekle");
    }
    await expect.poll(() => durumlar(page, ".deneyim > li")).toEqual(Array(5).fill("bitti"));
    expect(await page.evaluate(() => (window as unknown as { sira: number[] }).sira)).toEqual([0, 1, 2, 3, 4]);
    if (isMobile) return;
    const ust = await page.locator("main:visible .deneyim > li").nth(1).evaluate((e) => e.getBoundingClientRect().top + scrollY);
    await page.setViewportSize({ width: 1280, height: Math.round(ust) + 30 });
    // `networkidle` değil: yerel sunucuda ikinci yüklemede önbellekten gelen istekler bitmiş sayılmaz
    await page.goto("/ozgecmis");
    await expect.poll(() => durumlar(page, ".deneyim > li")).toEqual([undefined, undefined, "bekle", "bekle", "bekle"]);
  });

  test("baskıda ve hareket azaltmada hepsi tamdır, kâğıtta deneyim çizgisi yoktur", async ({ page }) => {
    await ac(page, "/ozgecmis");
    await page.emulateMedia({ media: "print" });
    const kayit = page.locator("main:visible .deneyim > li").first();
    await expect(kayit).toHaveCSS("padding-left", "0px");
    expect(await kayit.evaluate((e) => [getComputedStyle(e, "::before").content, getComputedStyle(e, "::after").content])).toEqual(["none", "none"]);
    await ac(page, "/projeler/axiar-one");
    await expect(page.locator("main:visible .merkez-hat").first()).toHaveCSS("visibility", "visible");
    await page.emulateMedia({ media: "screen", reducedMotion: "reduce" });
    for (const [yol, sel] of [["/hizmetler", ".senaryo-hat"], ["/projeler/axiar-one", ".merkez-hat"], ["/ozgecmis", ".deneyim > li"]]) {
      await page.goto(yol);
      await page.waitForTimeout(600);
      expect((await durumlar(page, sel)).filter((d) => d === "bekle" || d === "oynuyor"), yol).toEqual([]);
      await expect(page.locator(`main:visible ${sel}`).first()).toHaveCSS("visibility", "visible");
    }
  });
});
