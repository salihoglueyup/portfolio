import { expect, test, type Page } from "@playwright/test";
import { profiles } from "../lib/data/profile";
import { donemOf, metin } from "../lib/donem";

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
    await page.getByRole("button", { name: "Ara", exact: true }).click();
    await expect(page.getByRole("dialog").getByRole("combobox")).toBeVisible();
  });
});

test("proje filtresi listeyi daraltır", async ({ page }) => {
  await page.goto("/projeler");
  const cards = page.locator("main a[href^='/projeler/']");
  const all = await cards.count();
  await expect(page.getByRole("button", { name: `Tümü ${all}`, exact: true })).toBeVisible();
  const filter = page.getByRole("button", { name: /^Güvenlik \d+$/ });
  // Süzgeçteki sayı listede kalan proje sayısıdır
  const count = Number((await filter.innerText()).match(/\d+/)![0]);
  expect(count).toBeLessThan(all);
  await filter.click();
  await expect(cards).toHaveCount(count);
});

test.describe("yalnızca masaüstü", () => {
  test.skip(({ isMobile }) => isMobile, "Ctrl+K ve tema düğmesi dar ekranda gizli");

  test("Ctrl+K ile projeye gidilir", async ({ page }) => {
    await page.goto("/");
    // Kısayol, sayfa etkileşime hazır olunca dinlenmeye başlar.
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Control+k");
    const menu = page.getByRole("dialog");
    // Yalnızca metninde geçen terim de bulunur
    await menu.getByRole("combobox").fill("lstm");
    await expect(menu.getByRole("option")).toHaveText([/CyberGuard AI/]);
    // Adında geçen (Güvenlik hizmeti) önce, etiketinde ya da içeriğinde geçenler proje sırasıyla sonra
    await menu.getByRole("combobox").fill("guvenlik");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/projeler\/universite-bilgi-sistemi$/);
  });

  test("site aydınlık açılır, seçilen tema sayfa değişince korunur", async ({ page }) => {
    // Bilgisayarı koyu temada olan ziyaretçi de aydınlık görür
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: /temaya geç/ }).click();
    // Fareli ekranda tema bir görünüm geçişiyle değişir; değer bir sonraki karede gelir.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).not.toHaveAttribute("data-tema-degisiyor");
    await page.goto("/projeler");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("tema düğmesine art arda iki tıklama temayı geri getirir", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const before = await page.locator("html").getAttribute("data-theme");
    const button = page.getByRole("button", { name: /temaya geç/ });
    const box = (await button.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(120);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page.locator("html")).toHaveAttribute("data-theme", before!);
    await expect(page.locator("html")).not.toHaveAttribute("data-tema-degisiyor");
  });
});

test("teklif formu kısa açıklamayı kabul etmez", async ({ page }) => {
  await page.goto("/#iletisim");
  await page.waitForLoadState("networkidle");
  // Form bu adreste telefonda da açık gelir
  const form = page.locator("#iletisim form");
  await form.locator("textarea[name=message]").fill("kısa");
  await form.getByRole("button", { name: "E-postayı hazırla" }).click();
  const alert = form.getByRole("alert");
  await expect(alert).toContainText("en az 20 karakter");
  // Uyarı mesaj kutusunun hemen altında, kutu hatalı olarak işaretli
  const message = form.locator("textarea[name=message]");
  await expect(message).toHaveAttribute("aria-invalid", "true");
  await expect(message).toHaveAttribute("aria-describedby", (await alert.getAttribute("id"))!);
  // İkisi aynı anda ölçülür: sayfa bölüme yumuşak kaydırmayla inerken konumlar değişiyor.
  const gap = await message.evaluate((box, id) => document.getElementById(id!)!.getBoundingClientRect().top - box.getBoundingClientRect().bottom, await alert.getAttribute("id"));
  expect(gap).toBeGreaterThanOrEqual(0);
  expect(gap).toBeLessThan(16);
});

test("hazır cümle konuyu seçer ve mesaja eklenir", async ({ page }) => {
  await page.goto("/hizmetler/guvenlik");
  await page.waitForLoadState("networkidle");
  const form = page.locator("main:visible form");
  const chip = form.getByRole("group", { name: "Şunlardan biri gibi mi?" }).getByRole("button").first();
  const text = (await chip.textContent())!;
  await chip.click();
  await expect(form.locator("textarea[name=message]")).toBeFocused();
  await expect(form.locator("textarea[name=message]")).toHaveValue(`${text} `);
  await expect(form.locator("select[name=service]")).toHaveValue("Güvenlik");
});

test("ana sayfada seçilen konunun hazır cümleleri çıkar", async ({ page }) => {
  await page.goto("/#iletisim");
  await page.waitForLoadState("networkidle");
  const form = page.locator("#iletisim form");
  const chips = form.getByRole("group", { name: "Şunlardan biri gibi mi?" }).getByRole("button");
  // Dört hizmetin ve iş teklifinin ilk cümlesi
  await expect(chips).toHaveCount(5);
  const first = await chips.first().textContent();
  await form.locator("select[name=service]").selectOption("Güvenlik");
  await expect(chips).toHaveCount(3);
  await expect(chips.first()).not.toHaveText(first!);
});

test("ana sayfadaki form geniş ekranda açık; telefonda iletişim bağlantısıyla açılır", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const details = page.locator("#iletisim details").first();
  await expect(details).toHaveJSProperty("open", !isMobile);
  await page.locator('main a[href="#iletisim"]').first().click();
  await expect(details).toHaveJSProperty("open", true);
  // Başka sayfadan gelince de
  await page.goto("/projeler");
  await page.waitForLoadState("networkidle");
  await page.locator("main").getByRole("link", { name: "İletişime geç" }).click();
  await expect(page).toHaveURL(/\/#iletisim$/);
  await expect(page.locator("#iletisim details").first()).toHaveJSProperty("open", true);
});

test("mesajın sonuna önce okunan yazı da yazılır, Gmail aynı metinle açılır", async ({ page, context }) => {
  await context.route("https://mail.google.com/**", (route) => route.fulfill({ body: "gmail" }));
  await page.goto("/yazilar/kucuk-isletmede-otomasyon");
  await page.waitForLoadState("networkidle");
  await page.locator("main").getByRole("link", { name: "İletişime geç" }).click();
  await expect(page).toHaveURL(/#talep-automation$/);
  const form = page.locator("main:visible form");
  await form.locator("textarea[name=message]").fill("Faturaları her ay elle giriyoruz, otomatikleşsin istiyoruz.");
  const popup = page.waitForEvent("popup");
  await form.getByRole("button", { name: "Gmail'de aç" }).click();
  const url = new URL((await popup).url());
  expect(url.hostname).toBe("mail.google.com");
  expect(url.searchParams.get("body")).toContain("Yazdığım sayfa: /hizmetler/otomasyon ← /yazilar/kucuk-isletmede-otomasyon");
});

test("çok uzun mesajda e-posta uygulaması yerine öbür yollar önerilir", async ({ page, isMobile }) => {
  test.skip(isMobile, "Sınır yalnızca Windows'ta");
  await page.goto("/hizmetler/otomasyon#yaz");
  await page.waitForLoadState("networkidle");
  const form = page.locator("main:visible form");
  await form.locator("textarea[name=message]").fill("İşçilik ücretlerini elle giriyoruz. ".repeat(33).trim());
  await form.getByRole("button", { name: "E-postayı hazırla" }).click();
  await expect(form.getByRole("alert")).toContainText("Mesajı kopyala");
  // Mesaj kısalınca uyarı kalkar
  await form.locator("textarea[name=message]").fill("Ücretleri elle giriyoruz.");
  await expect(form.getByRole("alert")).toHaveCount(0);
});

test("sayfa yolu %200 yazıda dar telefondan taşmaz", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/projeler/universite-bilgi-sistemi");
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const nav = page.getByRole("navigation", { name: "Sayfa yolu" });
  // Üst sayfaların adı okunur kalır
  expect(await nav.getByRole("link").evaluateAll((links) => links.every((a) => a.scrollWidth <= a.clientWidth + 1 || getComputedStyle(a).display === "inline"))).toBe(true);
  const right = await nav.evaluate((e) => Math.max(...[...e.querySelectorAll("li, a, span, svg")].map((x) => x.getBoundingClientRect().right)));
  expect(right).toBeLessThanOrEqual(320);
});

test("çizimin bölüm adları dar telefonda ve %200 yazıda kesilmez", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/en/projects/portfolio", "/en/projects/ecozyon-tech", "/projeler/cyberguard-ai"]) {
    await page.goto(path);
    for (const size of ["100%", "200%"]) {
      await page.evaluate((s) => (document.documentElement.style.fontSize = s), size);
      const cut = await page.locator("main:visible .pafta").evaluate((frame) => {
        const right = frame.getBoundingClientRect().right;
        return [...frame.querySelectorAll(".bilgi")].filter((e) => e.scrollWidth > e.clientWidth || e.getBoundingClientRect().right > right).map((e) => e.textContent);
      });
      expect(cut, `${path} ${size}`).toEqual([]);
    }
  }
});

test("telefonda başa dön düğmesi yalnızca yukarı kaydırınca görünür", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/yazilar/kucuk-isletmede-otomasyon");
  await page.waitForLoadState("networkidle");
  const button = page.getByRole("button", { name: "Sayfanın başına dön", includeHidden: true });
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
  await page.waitForTimeout(150);
  await expect(button).toHaveCSS("opacity", "0");
  await page.evaluate(() => window.scrollTo({ top: 1300, behavior: "instant" }));
  await expect(button).toHaveCSS("opacity", "1");
});

test("hizmetler sayfası dört hizmete, hizmet sayfası öbür üçüne götürür", async ({ page }) => {
  await page.goto("/hizmetler");
  const main = page.locator("main:visible");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("Derdin hangisine benziyor?");
  await expect(main.locator("a[href^='/hizmetler/']")).toHaveCount(4);
  await main.locator("a[href='/hizmetler/otomasyon']").first().click();
  await expect(page).toHaveURL(/\/hizmetler\/otomasyon$/);
  const others = page.getByRole("navigation", { name: "Diğer konular" });
  await expect(others.getByRole("link")).toHaveCount(3);
  await expect(page.getByRole("navigation", { name: "Sayfa yolu" }).getByRole("link", { name: "Hizmetler" })).toHaveAttribute("href", "/hizmetler");
});

test("sızıntı demosu yönteme göre sonucu değiştirir", async ({ page }) => {
  await page.goto("/yazilar/cyberguard-olcum-hatasi");
  await page.waitForLoadState("networkidle");
  const demo = page.locator("figure").filter({ hasText: "Kaç kayıt iki kümeye birden düşüyor?" });
  await expect(demo.locator("dd").first()).toContainText("%100");
  await demo.getByRole("radio", { name: /Önce böl/ }).check();
  await expect(demo.locator("dd").first()).toContainText("%0");
  await expect(demo).toContainText("kümeler sınırda ayrılıyor");
});

test.describe("hareket", () => {
  for (const path of ["/", "/hizmetler", "/hizmetler/yapay-zeka-ve-rag", "/yazilar", "/araclar", "/ozgecmis"]) {
    test(`${path} sayfasında durmadan çalışan animasyon yok`, async ({ page }) => {
      await page.goto(path);
      const endless = await page.evaluate(() =>
        document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity).map((a) => (a as CSSAnimation).animationName),
      );
      expect(endless).toEqual([]);
    });
  }
});

test("kopyala düğmesi aynı genişlikte kalır, art arda basınca mesaj erken kapanmaz", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.clock.install();
  await page.goto("/yazilar/kucuk-isletmede-otomasyon");
  await page.waitForLoadState("networkidle");
  const button = page.locator("main:visible").getByRole("button", { name: "Bağlantıyı kopyala" });
  const message = page.locator("main:visible").getByRole("status").filter({ hasText: "Kopyalandı" });
  const width = (await button.boundingBox())!.width;
  await button.click();
  await expect(message).toHaveCount(1);
  expect((await button.boundingBox())!.width).toBe(width);
  await message.locator("span").evaluate((e) => e.setAttribute("data-eski", ""));
  await page.clock.runFor(2000);
  await button.click();
  // İkinci kopyalama cümleyi yeniden ekler, ekran okuyucu bir daha okur
  await expect(message.locator("span:not([data-eski])")).toHaveText("Kopyalandı");
  await page.clock.runFor(1500);
  await expect(message).toHaveCount(1);
  await page.clock.runFor(1500);
  await expect(message).toHaveCount(0);
});

test("kopyalanamazsa düğme bunu söyler", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("izin yok"));
  });
  await page.goto("/yazilar/cyberguard-olcum-hatasi");
  await page.waitForLoadState("networkidle");
  const main = page.locator("main:visible");
  const link = main.getByRole("button", { name: "Bağlantıyı kopyala" });
  await expect(link.getByText("Kopyalanamadı")).toBeHidden();
  await link.click();
  await expect(link.getByText("Kopyalanamadı")).toBeVisible();
  await expect(main.getByRole("status").filter({ hasText: "Kopyalanamadı" })).toHaveCount(1);
  await main.locator("pre + button").first().click();
  await expect(main.locator("pre + button").first()).toHaveText(/Kopyalanamadı/);
});

test("hesaplayıcı kaydırıcıları en az 24 piksel yüksektir, klavyeyle oynar ve çizgisi dolar", async ({ page }) => {
  await page.goto("/araclar");
  await page.waitForLoadState("networkidle");
  const slider = page.locator("#otomasyon input[type=range]").first();
  expect((await slider.boundingBox())!.height).toBeGreaterThanOrEqual(24);
  await expect(slider).toHaveCSS("appearance", "none");
  const [before, fill] = await slider.evaluate((e: HTMLInputElement) => [e.value, e.style.getPropertyValue("--dolu")]);
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue(String(Number(before) + 1));
  expect(await slider.evaluate((e) => e.style.getPropertyValue("--dolu"))).not.toBe(fill);
});

test("yazıdaki kod bloğu kopyalanır", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/yazilar/cyberguard-olcum-hatasi");
  await page.waitForLoadState("networkidle");
  const main = page.locator("main:visible");
  await expect(main.locator("figcaption").first()).toHaveText("Önceki hâli: hatalı sıra");
  await main.getByRole("button", { name: "Kopyala" }).first().click();
  await expect(main.getByRole("status").filter({ hasText: "Kod kopyalandı." })).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("train_test_split(X_seq, y_seq, test_size=0.2)");
  // Kod sayfayı yana taşırmaz
  const wide = await main.locator("pre").evaluateAll((pres) => pres.filter((p) => p.getBoundingClientRect().right > innerWidth).length);
  expect(wide).toBe(0);
});

test("rehber yazılarda akış çizimi var", async ({ page }) => {
  for (const [path, steps] of [
    ["/yazilar/rag-belge-asistani", 4],
    ["/en/blog/small-business-automation", 6],
  ] as const) {
    await page.goto(path);
    await expect(page.locator("main:visible figure:has(.sekil-alti) li"), path).toHaveCount(steps);
  }
});

test("404 sayfası önerilerle açılır ve aramayı başlatır", async ({ page }) => {
  const res = await page.goto("/projeler/olmayan-proje");
  expect(res?.status()).toBe(404);
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("navigation", { name: "Belki bunlardan biri" }).getByRole("link")).toHaveCount(5);
  await page.locator("main").getByRole("button", { name: "Ara", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("combobox")).toBeVisible();
});

test("araçlar sayfası hesaplar", async ({ page }) => {
  await page.goto("/araclar");
  await page.waitForLoadState("networkidle");
  const memory = page.locator("figure").filter({ hasText: "Hangi model" });
  await memory.getByRole("radio", { name: /16 bit/ }).check();
  await expect(memory.getByRole("status")).toContainText("GB");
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

test("içindekiler uzun bölümde ve yukarı kaydırınca doğru bölümü gösterir", async ({ page, isMobile }) => {
  test.skip(isMobile, "içindekiler geniş ekranda");
  await page.goto("/projeler/cyberguard-ai");
  await page.waitForLoadState("networkidle");
  const current = page.getByRole("navigation", { name: "Bu sayfada" }).locator("[aria-current=location]");
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await expect(current).toHaveText("Sınırlar");
  // "Nasıl çalışıyor" bölümünün ortası: ekranda başlık yok, yalnızca metin ve şema
  await page.evaluate(() => {
    const next = document.getElementById("teknik-tercihler")!.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: next - 400, behavior: "instant" });
  });
  await expect(current).toHaveText("Nasıl çalışıyor");
});

test("hesaplayıcı seçenekleri ok tuşuyla değişir", async ({ page }) => {
  await page.goto("/araclar");
  await page.waitForLoadState("networkidle");
  await page.getByRole("radio", { name: /4 bit/ }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("radio", { name: "8 bit" })).toBeChecked();
});

test("her formun başında müsaitlik yazar, özgeçmişte her dönemde doğru kalan cümle durur", async ({ page }) => {
  const donem = donemOf(new Date());
  for (const [path, locale] of [["/", "tr"], ["/hizmetler", "tr"], ["/hizmetler/otomasyon", "tr"], ["/en/services", "en"]] as const) {
    await page.goto(path);
    await expect(page.locator("main form").getByText(metin(profiles[locale].formNote, donem)), path).toHaveCount(1);
  }
  await page.goto("/ozgecmis");
  await expect(page.getByText(profiles.tr.resumeAvailability)).toBeVisible();
});

test("form konusu bağlam yokken yapay zekâ seçili gelmez", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#iletisim select[name=service]")).toHaveValue("Diğer / emin değilim");
});

test("içindekiler çok yüksek ekranda da son bölümü işaretler", async ({ page, isMobile }) => {
  test.skip(isMobile, "içindekiler geniş ekranda");
  await page.setViewportSize({ width: 1440, height: 1400 });
  await page.goto("/yazilar/kucuk-isletmede-otomasyon");
  await page.waitForLoadState("networkidle");
  const toc = page.getByRole("navigation", { name: "Bu yazıda" });
  await toc.getByRole("link", { name: "Ölç", exact: true }).click();
  await expect(toc.locator("[aria-current=location]")).toHaveText("Ölç");
});

test("hizmet sayfasındaki form kendi konusuyla gelir, mesaj kopyalanır", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/hizmetler/guvenlik");
  await page.waitForLoadState("networkidle");
  const form = page.locator("#talep-security");
  await expect(form.locator("select[name=service]")).toHaveValue("Güvenlik");
  await expect(form.locator("[name=budget]")).toBeHidden();
  await form.getByText("Kurum, zaman ya da bütçe ekle").click();
  await form.locator("[name=company]").fill("Örnek Ltd");
  await form.getByRole("button", { name: "Mesajı kopyala" }).click();
  await expect(form.getByRole("alert")).toContainText("en az 20 karakter");
  await form.locator("[name=message]").fill("Yetkileri gözden geçirmek istiyoruz.");
  await form.getByRole("button", { name: "Mesajı kopyala" }).click();
  await expect(form.getByRole("status")).toContainText("Mesaj kopyalandı");
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("Konu: Güvenlik");
  expect(text).toContain("Kurum: Örnek Ltd");
});

test("hesaplayıcı sonucu aynı sayfadaki mesaja eklenir, yazılanı silmez", async ({ page }) => {
  await page.goto("/hizmetler/otomasyon");
  await page.waitForLoadState("networkidle");
  const message = page.locator("#talep-automation [name=message]");
  await message.fill("Faturaları elle giriyoruz.");
  const add = page.getByRole("link", { name: "Bu hesapla bana yaz" });
  await add.click();
  await expect(message).toHaveValue(/^Faturaları elle giriyoruz\.\n\nHaftada 5 kez[^]*77 saat/);
  await expect(message).toBeFocused();
  await expect(message).toBeInViewport();
  await page.getByLabel("Kaç kişi yapıyor").fill("2");
  await add.click();
  await expect(message).toHaveValue(/2 kişinin kişi başı 20 dakikasını/);
  expect((await message.inputValue()).match(/Haftada/g)).toHaveLength(1);
});

test("hesap başka sayfadan forma taşınır, maliyet yalnızca istenirse eklenir", async ({ page }) => {
  await page.goto("/araclar");
  await page.waitForLoadState("networkidle");
  await page.getByLabel(/saatlik maliyeti/).fill("100");
  await page.getByRole("link", { name: "Bu hesapla bana yaz" }).click();
  await expect(page).toHaveURL(/\/hizmetler\/otomasyon#talep-automation$/);
  const message = page.locator("#talep-automation [name=message]");
  await expect(message).toHaveValue(/77 saat/);
  await expect(message).not.toHaveValue(/maliyet/);
  await expect(message).toBeInViewport();
  await page.goBack();
  await page.getByLabel("Maliyeti de ekle").check();
  await page.getByRole("link", { name: "Bu hesapla bana yaz" }).click();
  await expect(message).toHaveValue(/yaklaşık 7\.667/);
  expect((await message.inputValue()).match(/Haftada/g)).toHaveLength(1);
});

test("proje ve yazı sonundaki davet konusu seçili forma götürür", async ({ page }) => {
  for (const [from, to] of [
    ["/projeler/cyberguard-ai", /\/hizmetler\/[a-z-]+#talep-/],
    ["/yazilar/kucuk-isletmede-otomasyon", /\/hizmetler\/otomasyon#talep-automation$/],
    ["/projeler", /\/#iletisim$/],
  ] as const) {
    await page.goto(from);
    await page.waitForLoadState("networkidle");
    await page.locator("main").getByRole("link", { name: "İletişime geç" }).click();
    await expect(page).toHaveURL(to);
  }
});

test("hesap bağlantısı yeni sekmede açılırsa bu sayfadaki form değişmez", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto("/hizmetler/otomasyon");
  await page.waitForLoadState("networkidle");
  const popup = page.context().waitForEvent("page");
  await page.getByRole("link", { name: "Bu hesapla bana yaz" }).click({ modifiers: ["ControlOrMeta"] });
  await popup;
  await expect(page.locator("#talep-automation [name=message]")).toHaveValue("");
});

test("proje akışı gerçek yazıdır: adımlar alt alta, iki aşama geniş ekranda yan yana", async ({ page, isMobile }) => {
  await page.goto("/projeler/univercity");
  const steps = page.getByRole("figure", { name: /Veri parçalanıp/ }).getByRole("listitem");
  await expect(steps).toHaveCount(8);
  const box = async (i: number) => (await steps.nth(i).boundingBox())!;
  const [first, second, fifth] = [await box(0), await box(1), await box(4)];
  expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
  if (isMobile) expect(fifth.y).toBeGreaterThan(second.y);
  else expect(fifth.x).toBeGreaterThan(first.x + first.width);
  const size = await steps.nth(0).evaluate((li) => Math.min(...[li, ...li.querySelectorAll("*")].map((e) => parseFloat(getComputedStyle(e).fontSize))));
  expect(size).toBeGreaterThanOrEqual(14);
});

test("proje çizimi metinden önce gelir; listede geniş ekranda çizim, telefonda ok görünür", async ({ page, isMobile }) => {
  await page.goto("/projeler");
  const rows = page.locator("main:visible li:has(a[href^='/projeler/'])");
  await expect(rows).toHaveCount(7);
  await expect(rows.locator(".pafta:visible")).toHaveCount(isMobile ? 0 : 7);
  await expect(rows.locator(".lucide-arrow-right:visible")).toHaveCount(isMobile ? 7 : 0);
  await rows.first().getByRole("link").click();
  await expect(page).toHaveURL(/\/projeler\/universite-bilgi-sistemi$/);
  const drawing = (await page.locator("main:visible .pafta").boundingBox())!;
  const problem = (await page.getByRole("heading", { name: "Problem" }).boundingBox())!;
  expect(drawing.y + drawing.height).toBeLessThan(problem.y);
});

test("giriş çizimi oturumda bir kez çizilir", async ({ page }) => {
  // Kısa süren hareket sayfanın içinde kaydedilir; dışarıdan bakmak yavaş makinede kaçırabilirdi
  await page.addInitScript(() => {
    const seen = ((window as unknown as { oynayan: string[] }).oynayan = []) as string[];
    document.addEventListener("animationstart", (e) => e.animationName.startsWith("cizim-") && seen.push(e.animationName));
  });
  const played = () => page.evaluate(() => (window as unknown as { oynayan: string[] }).oynayan.length);
  const flag = () => page.evaluate(() => "cizim" in document.documentElement.dataset);
  await page.goto("/");
  // Ölçü çizgisi, üç harf ve üç tarama
  await expect.poll(played).toBe(7);
  await expect.poll(flag).toBe(false);
  // Başka sayfaya gidip dönünce ve yenileyince yeniden oynamaz
  await page.locator("main:visible").getByRole("link", { name: "Özgeçmiş" }).first().click();
  await expect(page).toHaveURL(/\/ozgecmis$/);
  await page.goBack();
  await expect(page.locator("main:visible .cizim")).toBeVisible();
  expect(await played()).toBe(7);
  await page.reload();
  // İşaret boyanmadan önce konur; yüklenen sayfada yoksa çizim oynamaz
  expect(await flag()).toBe(false);
  expect(await played()).toBe(0);
});

test.describe("proje çiziminin oynaması", () => {
  const state = (page: Page) => page.locator("main:visible .oynat").getAttribute("data-durum");
  const faded = (page: Page) =>
    page.locator("main:visible .oynat").evaluate((e) => [...e.querySelectorAll("[data-adim]")].filter((x) => getComputedStyle(x).opacity !== "1").length);

  test("görününce bir kez oynar, düğme yeniden oynatır, sayfaya dönünce kendiliğinden başlamaz", async ({ page }) => {
    await page.goto("/projeler/univercity");
    await page.locator("main:visible .oynat").scrollIntoViewIfNeeded();
    await expect.poll(() => state(page)).toBe("oynuyor");
    await expect.poll(() => state(page)).toBe("bitti");
    expect(await faded(page)).toBe(0);
    await page.getByRole("button", { name: "Çizimi yeniden oynat" }).click();
    expect(await state(page)).toBe("oynuyor");
    expect(await faded(page)).toBeGreaterThan(0);
    await page.getByRole("banner").getByRole("link", { name: /Ana sayfa/ }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goBack();
    await expect(page.locator("main:visible .oynat")).toBeVisible();
    expect(await state(page)).toBe("bitti");
  });

  test("oynaması biten çizim, hareketsiz çizimle aynıdır", async ({ page, isMobile }) => {
    test.skip(isMobile);
    const places = () =>
      page.locator("main:visible .oynat").evaluate((e) => {
        e.dataset.durum = "bitti";
        const frame = e.getBoundingClientRect();
        return [...e.querySelectorAll(".pafta svg *")].map((x) => x.getBoundingClientRect()).map((r) => [r.x - frame.x, r.y - frame.y, r.width, r.height].map(Math.round));
      });
    for (const slug of ["axiar-one", "univercity", "cyberguard-ai", "carbontrace", "universite-bilgi-sistemi", "ecozyon-tech", "portfolyo"]) {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto(`/projeler/${slug}`);
      const played = await places();
      await page.emulateMedia({ reducedMotion: "reduce" });
      expect(played, slug).toEqual(await places());
    }
  });

  test("baskıda ve hareket azaltmada çizim tamdır, düğme yoktur", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/projeler/cyberguard-ai");
    expect(await faded(page)).toBe(0);
    await expect(page.locator("main:visible .oynat-dugme")).toBeHidden();
    // Hareket açık, çizim daha oynamadan yazdırılırsa
    await page.emulateMedia({ reducedMotion: "no-preference", media: "print" });
    await page.locator("main:visible .oynat").evaluate((e) => (e.dataset.durum = "bekle"));
    expect(await faded(page)).toBe(0);
    await expect(page.locator("main:visible .oynat-dugme")).toBeHidden();
  });

  test.describe("JavaScript kapalıyken", () => {
    test.use({ javaScriptEnabled: false });
    test("çizim tam görünür, işe yaramayan düğme görünmez", async ({ page }) => {
      await page.goto("/projeler/cyberguard-ai");
      expect(await faded(page)).toBe(0);
      await expect(page.locator(".oynat-dugme")).toBeHidden();
    });
  });
});

for (const from of ["/projeler", "/"]) {
  test(`${from} sayfasındaki çizim, projenin sayfasına büyüyerek gider`, async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto(from, { waitUntil: "networkidle" });
    await page.evaluate(() => {
      const names = ((window as unknown as { gecis: Set<string> }).gecis = new Set<string>());
      const look = () => {
        for (const a of document.getAnimations()) names.add((a.effect as KeyframeEffect | null)?.pseudoElement ?? "");
        requestAnimationFrame(look);
      };
      look();
    });
    await page.locator("main:visible").getByRole("link", { name: /UniverCity/ }).first().click();
    await expect(page).toHaveURL(/\/projeler\/univercity$/);
    await expect
      .poll(() => page.evaluate(() => [...(window as unknown as { gecis: Set<string> }).gecis].filter((n) => n.includes("group(cizim-"))))
      .toEqual(["::view-transition-group(cizim-univercity)"]);
  });
}

test("içeri girerken sayfa ileri, listeye dönerken geri kayar; yan yana sayfalarda yön menüdeki sıradadır", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto("/projeler", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    const w = window as unknown as { gecis: string[] };
    w.gecis = [];
    const start = document.startViewTransition.bind(document) as (o: unknown) => ViewTransition;
    document.startViewTransition = ((o: { types?: string[] }) => {
      const transition = start(o);
      transition.ready.then(
        () => {
          const moves = document.getAnimations().map((a) => `${(a.effect as KeyframeEffect).pseudoElement} ${(a as CSSAnimation).animationName}`);
          // Sayfanın grubu yerinden oynarsa kaydırılmış sayfa dikey uçar; üst menü de kıpırdamaz
          const strays = moves.filter((m) => /group\((_|ust-menu)|\(ust-menu\) /.test(m));
          w.gecis.push([o.types?.join() || "yok", moves.some((m) => m.endsWith("sayfa-gir")), strays.length].join(" "));
        },
        () => {},
      );
      return transition;
    }) as typeof document.startViewTransition;
  });
  const seen = () => page.evaluate(() => (window as unknown as { gecis: string[] }).gecis);
  await page.evaluate(() => scrollTo({ top: 600, behavior: "instant" }));
  await page.locator("main:visible").locator('a[href="/projeler/ecozyon-tech"]').click();
  await expect(page).toHaveURL(/ecozyon-tech$/);
  await expect.poll(seen).toEqual(["ileri true 0"]);
  await page.getByRole("banner").getByRole("link", { name: "Projeler" }).click();
  await expect(page).toHaveURL(/\/projeler$/);
  await expect.poll(seen).toEqual(["ileri true 0", "geri true 0"]);
  await page.getByRole("banner").getByRole("link", { name: "Hizmetler" }).click();
  await expect(page).toHaveURL(/\/hizmetler$/);
  await expect.poll(seen).toEqual(["ileri true 0", "geri true 0", "ileri true 0"]);
  await page.getByRole("banner").getByRole("link", { name: "Projeler" }).click();
  await expect(page).toHaveURL(/\/projeler$/);
  await expect.poll(seen).toEqual(["ileri true 0", "geri true 0", "ileri true 0", "geri true 0"]);
});

test.describe("aşağı inildikçe çizilenler", () => {
  const states = (page: Page) => page.locator("main:visible").evaluate((m) => [...m.querySelectorAll<HTMLElement>("[data-ciz]")].map((e) => e.dataset.ciz));

  test("şerit soldan sağa bir kez açılır, sayfaya dönünce yeniden başlamaz", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const strip = page.locator("main:visible .bant:has(+ #hizmetler)");
    await expect(strip).toHaveAttribute("data-ciz", "bekle");
    // Yarı yolda durdurulup bakılır: şerit bir anda belirmesin, yazı beklemesin
    await strip.evaluate((e) => {
      e.addEventListener("animationstart", () => e.getAnimations().forEach((a) => a.pause()));
      scrollTo({ top: e.getBoundingClientRect().top + scrollY - innerHeight / 2, behavior: "instant" });
    });
    await expect(strip).toHaveAttribute("data-ciz", "oynuyor");
    await expect.poll(() => strip.evaluate((e) => e.getAnimations()[0]?.playState)).toBe("paused");
    const right = await strip.evaluate((e) => {
      e.getAnimations()[0].currentTime = 60;
      return parseFloat(getComputedStyle(e).clipPath.split(" ")[1]);
    });
    expect(right).toBeGreaterThan(5);
    expect(right).toBeLessThan(95);
    await expect(page.locator("#hizmetler h2")).toHaveCSS("opacity", "1");
    await strip.evaluate((e) => e.getAnimations()[0].play());
    await expect(strip).toHaveAttribute("data-ciz", "bitti");
    await page.locator("#hizmetler").getByRole("link", { name: /Otomasyon/ }).click();
    await expect(page).toHaveURL(/otomasyon$/);
    await page.goBack();
    await expect(strip).toBeVisible();
    await expect(strip).toHaveAttribute("data-ciz", "bitti");
  });

  test("uzağa gidip dönünce hiçbir çizgi yeniden oynamaz", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    await expect.poll(async () => (await states(page)).every((s) => s === "bitti")).toBe(true);
    // Next.js en çok üç sayfa saklar; dördüncüde ana sayfa atılır, dönünce yeniden kurulur
    for (const [name, path] of [["Projeler", "/projeler"], ["Hizmetler", "/hizmetler"], ["Hakkımda", "/hakkimda"]]) {
      await page.getByRole("banner").getByRole("link", { name }).click();
      await page.waitForURL(`**${path}`);
    }
    for (const path of ["/hizmetler", "/projeler", "/"]) {
      await page.goBack();
      await page.waitForURL(`**${path}`);
    }
    await expect(page.locator("main:visible #hizmetler")).toBeAttached();
    expect((await states(page)).filter((s) => s !== "bitti")).toEqual([]);
  });

  test("betik geç gelirse ekrandaki çizgi silinip yeniden çizilmez", async ({ page }) => {
    await page.addInitScript(() => {
      const seen = ((window as unknown as { silinen: string[] }).silinen = [] as string[]);
      new MutationObserver((all) => {
        for (const { target } of all) {
          const box = (target as HTMLElement).getBoundingClientRect();
          if ((target as HTMLElement).dataset.ciz === "bekle" && box.bottom > 0 && box.top < innerHeight) seen.push((target as HTMLElement).className);
        }
      }).observe(document, { subtree: true, attributeFilter: ["data-ciz"] });
    });
    await page.route("**/*.js", async (route) => {
      await new Promise((r) => setTimeout(r, 800));
      await route.continue();
    });
    await page.goto("/#surec", { waitUntil: "networkidle" });
    await expect.poll(async () => (await states(page)).includes("bekle")).toBe(true);
    expect(await page.evaluate(() => (window as unknown as { silinen: string[] }).silinen)).toEqual([]);
  });

  test("çalışma adımları 1'den 4'e sırayla çizilir", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      const log = ((window as unknown as { sira: number[] }).sira = [] as number[]);
      document.querySelectorAll<HTMLElement>(".adimlar > li").forEach((e, i) =>
        new MutationObserver(() => e.dataset.ciz === "oynuyor" && log.push(i + 1)).observe(e, { attributeFilter: ["data-ciz"] }),
      );
      document.querySelector("#surec")!.scrollIntoView({ block: "start", behavior: "instant" });
    });
    await expect.poll(() => page.evaluate(() => (window as unknown as { sira: number[] }).sira)).toEqual([1, 2, 3, 4]);
  });

  test("en alta atlayınca bekleyen çizgi kalmaz", async ({ page }) => {
    for (const path of ["/", "/hizmetler", "/projeler/cyberguard-ai"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      expect(await states(page), path).toContain("bekle");
      await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
      await expect.poll(async () => (await states(page)).every((s) => s === "bitti"), path).toBe(true);
    }
  });

  test("hareket azaltmada ve baskıda her çizgi yerindedir", async ({ page }) => {
    const hidden = () =>
      page.locator("main:visible").evaluate((m) => [...m.querySelectorAll(".bant")].filter((e) => getComputedStyle(e).visibility === "hidden").length);
    await page.goto("/", { waitUntil: "networkidle" });
    expect(await hidden()).toBeGreaterThan(0);
    await page.emulateMedia({ media: "print" });
    expect(await hidden()).toBe(0);
    await page.emulateMedia({ media: "screen", reducedMotion: "reduce" });
    expect(await hidden()).toBe(0);
    await page.goto("/hizmetler", { waitUntil: "networkidle" });
    expect(await states(page)).toEqual([]);
  });
});

test.describe("ziyaretçiye karşılık veren efektler", () => {
  const cards = (page: Page) => page.locator("main:visible #projeler .kart-cizimi");
  const states = (page: Page) => cards(page).evaluateAll((all) => all.map((e) => (e as HTMLElement).dataset.durum));
  const faded = (page: Page) => cards(page).evaluateAll((all) => all.flatMap((e) => [...e.querySelectorAll("[data-adim]")]).filter((x) => getComputedStyle(x).opacity !== "1").length);

  test("fare karta gelince ya da klavyeyle gelinince çizim bir kez oynar", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/", { waitUntil: "networkidle" });
    expect(await states(page)).toEqual(["bitti", "bitti", "bitti"]);
    expect(await faded(page)).toBe(0);
    await page.locator("#projeler li.group").first().hover();
    await expect.poll(() => states(page)).toEqual(["oynuyor", "bitti", "bitti"]);
    await expect.poll(() => states(page)).toEqual(["bitti", "bitti", "bitti"]);
    // Fare üstünde dururken baştan başlamaz
    await page.waitForTimeout(400);
    expect(await states(page)).toEqual(["bitti", "bitti", "bitti"]);
    await page.mouse.move(0, 0);
    await page.locator("#projeler li.group").first().getByRole("link").focus();
    await page.keyboard.press("Tab");
    await expect.poll(async () => (await states(page))[1]).toBe("oynuyor");
  });

  test("geri dönünce duran farenin altındaki kart yeniden oynamaz", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator("#projeler li.group").first().hover();
    await expect.poll(async () => (await states(page))[0]).toBe("oynuyor");
    await expect.poll(async () => (await states(page))[0]).toBe("bitti");
    await page.mouse.down();
    await page.mouse.up();
    await expect(page).toHaveURL(/universite-bilgi-sistemi$/);
    await page.evaluate(() => {
      const w = window as unknown as { oynayan: number };
      w.oynayan = 0;
      new MutationObserver((all) => all.forEach(({ target }) => (target as HTMLElement).matches(".kart-cizimi") && w.oynayan++)).observe(document, { subtree: true, attributeFilter: ["data-durum"] });
    });
    await page.goBack();
    await expect(cards(page).first()).toBeVisible();
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => (window as unknown as { oynayan: number }).oynayan)).toBe(0);
  });

  test("proje sayfası atılıp yeniden kurulunca çizimi kendiliğinden bir daha oynamaz", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/projeler/axiar-one", { waitUntil: "networkidle" });
    const drawing = page.locator("main:visible .oynat:not(.kart-cizimi)");
    await expect(drawing).toHaveAttribute("data-durum", "bitti");
    // Next.js en çok üç sayfa saklar
    for (const [name, path] of [["Hizmetler", "/hizmetler"], ["Yazılar", "/yazilar"], ["Hakkımda", "/hakkimda"], ["Projeler", "/projeler"]]) {
      await page.getByRole("banner").getByRole("link", { name }).click();
      await page.waitForURL(`**${path}`);
    }
    await page.locator('main:visible a[href="/projeler/axiar-one"]').click();
    await expect(page).toHaveURL(/axiar-one$/);
    await expect(drawing).toBeVisible();
    await page.waitForTimeout(400);
    await expect(drawing).toHaveAttribute("data-durum", "bitti");
  });

  test("dokunmatik ekranda çizim görününce bir kez oynar, sayfaya dönünce yeniden başlamaz", async ({ page, isMobile }) => {
    test.skip(!isMobile);
    await page.goto("/", { waitUntil: "networkidle" });
    expect(await states(page)).toEqual(["bekle", "bekle", "bekle"]);
    for (let i = 0; i < 3; i++) {
      await cards(page).nth(i).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect.poll(async () => (await states(page))[i]).toBe("bitti");
    }
    expect(await faded(page)).toBe(0);
    await page.locator("#projeler li.group").first().getByRole("link").click();
    await expect(page).toHaveURL(/universite-bilgi-sistemi$/);
    await page.goBack();
    await expect(cards(page).first()).toBeVisible();
    expect(await states(page)).toEqual(["bitti", "bitti", "bitti"]);
  });

  test("hareket azaltmada ve baskıda karttaki çizim tamdır", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });
    expect(await faded(page)).toBe(0);
    await page.emulateMedia({ media: "screen", reducedMotion: "reduce" });
    expect(await faded(page)).toBe(0);
    await page.reload();
    expect(await states(page)).toEqual(["bitti", "bitti", "bitti"]);
  });

  test("girişteki çizimin üstünde fare, bulunduğu yerin ölçüsünü yazar", async ({ page, isMobile }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const cursor = page.locator("main:visible .cizim .olcu-imleci");
    await expect(cursor).toHaveCSS("opacity", "0");
    if (isMobile) return;
    const box = (await page.locator("main:visible .cizim").boundingBox())!;
    await page.mouse.move(box.x + 100, box.y + 200);
    await expect(cursor).toHaveCSS("opacity", "1");
    await expect(cursor.locator("text")).toHaveText(/^x 100\s+y 200$/);
    // Kenarda yazı çizimin içinde kalır
    await page.mouse.move(box.x + box.width - 5, box.y + 5);
    const label = (await cursor.locator("rect").boundingBox())!;
    expect(label.x + label.width).toBeLessThanOrEqual(box.x + box.width);
    expect(label.y).toBeGreaterThanOrEqual(box.y);
    await page.mouse.move(box.x + 100, box.y + box.height + 150);
    await expect(cursor).toHaveCSS("opacity", "0");
    // Çizimin yarısı menünün altındayken yazı menünün arkasında kalmaz; dar pencerede de küçülmez
    await page.setViewportSize({ width: 400, height: 700 });
    await page.evaluate(() => scrollTo({ top: 80, behavior: "instant" }));
    const header = (await page.getByRole("banner").boundingBox())!;
    await page.mouse.move(200, header.y + header.height + 12);
    await expect(cursor).toHaveCSS("opacity", "1");
    const small = (await cursor.locator("rect").boundingBox())!;
    expect(small.y).toBeGreaterThanOrEqual(header.y + header.height);
    expect(small.height).toBeGreaterThanOrEqual(21);
  });

  test("menüdeki işaret eski sayfanın adından yenisine kayar", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/projeler", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      const names = ((window as unknown as { gecis: Set<string> }).gecis = new Set<string>());
      const look = () => {
        for (const a of document.getAnimations()) names.add((a.effect as KeyframeEffect | null)?.pseudoElement ?? "");
        requestAnimationFrame(look);
      };
      look();
    });
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Ana menü" });
    await nav.getByRole("link", { name: "Yazılar" }).click();
    await expect(page).toHaveURL(/\/yazilar$/);
    await expect(nav.locator(".menu-cizgi")).toHaveCount(1);
    await expect(nav.getByRole("link", { name: "Yazılar" }).locator(".menu-cizgi")).toBeVisible();
    // Hareket, yeni sayfa yerleştikten bir an sonra başlayabilir
    await expect.poll(() => page.evaluate(() => [...(window as unknown as { gecis: Set<string> }).gecis])).toContain("::view-transition-group(menu-cizgi)");
  });

  test("içindekilerdeki işaret okunan bölümün yanındadır, yazı büyüyünce de", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const toc = page.getByRole("navigation", { name: "Bu sayfada" });
    const gap = () =>
      toc.evaluate((nav) => {
        const [mark, link] = [".toc-isareti", "[aria-current]"].map((s) => nav.querySelector(s)!.getBoundingClientRect());
        return Math.abs(mark.top - link.top) + Math.abs(mark.height - link.height);
      });
    await expect.poll(gap).toBeLessThan(1);
    await page.evaluate(() => document.querySelector("#surec")!.scrollIntoView({ behavior: "instant" }));
    await expect(toc.locator("[aria-current]")).toHaveText("Nasıl çalışırım");
    await expect.poll(gap).toBeLessThan(1);
    await page.evaluate(() => (document.documentElement.style.fontSize = "125%"));
    await expect.poll(gap).toBeLessThan(1);
  });
});

test("kod bağlantısı özetin hemen altında, sınırlar notu ölçüm yazısına bağlı", async ({ page }) => {
  await page.goto("/projeler/cyberguard-ai");
  const code = (await page.getByRole("link", { name: "Kaynak kodu" }).boundingBox())!;
  const problem = (await page.getByRole("heading", { name: "Problem" }).boundingBox())!;
  expect(code.y).toBeLessThan(problem.y);
  await page.locator("article").getByRole("link", { name: /neden güvenilir değildi/ }).click();
  await expect(page).toHaveURL(/\/yazilar\/cyberguard-olcum-hatasi$/);
});

test("ana sayfa sırası: ben, projeler, hizmetler, geçmişim, yazılar, iletişim", async ({ page }) => {
  await page.goto("/");
  const ids = await page.locator("main section[id]").evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(["hakkimda", "projeler", "hizmetler", "surec", "deneyim", "teknolojiler", "yazilar", "sorular", "iletisim"]);
});

test("ana sayfada son üç iş durur, hepsi Hakkımda'dadır; eski /#egitim adresi oraya giden satırı açar", async ({ page }) => {
  await page.goto("/#egitim");
  await expect(page.locator("#deneyim").getByRole("listitem")).toHaveCount(3);
  const all = page.locator("#egitim").getByRole("link");
  await expect(all).toBeInViewport();
  await all.click();
  await expect(page).toHaveURL(/\/hakkimda$/);
  await expect(page.locator("main:visible #deneyim").getByRole("listitem")).toHaveCount(5);
  await expect(page.locator("main:visible #egitim")).toBeVisible();
});

test("ne aradığım tanıtım cümlesinin altında, düğmelerin üstünde yazar", async ({ page }) => {
  await page.goto("/");
  const text = (await page.getByText(metin(profiles.tr.availability, donemOf(new Date()))).first().boundingBox())!;
  const intro = (await page.getByText("Otomasyonu, web uygulamasını ve güvenliği").first().boundingBox())!;
  const button = (await page.locator('main a[href="#iletisim"]').first().boundingBox())!;
  expect(intro.y + intro.height).toBeLessThanOrEqual(text.y);
  expect(text.y + text.height).toBeLessThanOrEqual(button.y);
});

test("çalışma adımları sırayla okunur: geniş ekranda iki sütun, ikisi de yukarıdan aşağı", async ({ page, isMobile }) => {
  await page.goto("/");
  const steps = page.locator("#surec li");
  const box = async (i: number) => (await steps.nth(i).boundingBox())!;
  const [one, two, three] = [await box(0), await box(1), await box(2)];
  expect(two.y).toBeGreaterThanOrEqual(one.y + one.height - 1);
  if (isMobile) expect(three.y).toBeGreaterThan(two.y);
  else {
    expect(three.x).toBeGreaterThan(one.x);
    expect(three.y).toBeCloseTo(one.y, 0);
  }
});

test("öne çıkan yazı en üstte durur, süzünce ayrıcalığı kalkar", async ({ page }) => {
  await page.goto("/yazilar", { waitUntil: "networkidle" });
  const rows = page.locator("main:visible ul > li:has(h2)");
  await expect(rows.first()).toContainText("Öne çıkan");
  await expect(rows.first().getByRole("link")).toHaveAttribute("href", "/yazilar/cyberguard-olcum-hatasi");
  await expect(rows.locator('a[href="/yazilar/cyberguard-olcum-hatasi"]')).toHaveCount(1);
  await page.locator("main:visible").getByRole("button", { name: /^Güvenlik/ }).click();
  await expect(page.getByText("Öne çıkan")).toHaveCount(0);
});

test("tanıtım cümlesi ve ilk düğme küçük dizüstünün ilk ekranında görünür", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const button = (await page.locator('main a[href="#iletisim"]').first().boundingBox())!;
    expect(button.y + button.height, path).toBeLessThan(768);
  }
});

test("ana sayfada yandaki içindekiler bölüme götürür ve yerini işaretler", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const toc = page.getByRole("navigation", { name: "Bu sayfada" });
  const ids = await page.locator("main section[id]").evaluateAll((els) => els.map((e) => `#${e.id}`));
  expect(await toc.getByRole("link").evaluateAll((els) => els.map((e) => e.getAttribute("href")))).toEqual(ids);
  await toc.getByRole("link", { name: "Deneyim" }).click();
  await expect(toc.getByRole("link", { name: "Deneyim" })).toHaveAttribute("aria-current", "location");
  await expect(page.locator("#deneyim")).toBeInViewport();
});

/** Bölüm bağlantısından sonra başka sayfaya geçip geri dönünce, ekrandaki sayfa da adresle birlikte dönmeli. */
async function leaveAndGoBack(page: Page, isMobile: boolean) {
  const from = page.url();
  if (isMobile) await page.getByRole("button", { name: "Menüyü aç" }).click();
  const menu = isMobile ? page.getByRole("dialog", { name: "Ana menü" }) : page.getByRole("banner");
  await menu.getByRole("link", { name: "Projeler" }).click();
  await expect(page).toHaveURL(/\/projeler$/);
  await expect(page.getByRole("heading", { level: 1, name: "Projeler" })).toBeVisible();
  // Yeni sayfa yerine otursun: başa kayma sürerken basılan geri, tarayıcıda konumu kaydırıyor
  await expect.poll(() => page.evaluate(() => scrollY === 0 && document.getAnimations().every((a) => a.playState !== "running"))).toBe(true);
  await page.goBack();
  await expect(page).toHaveURL(from);
  await expect(page.getByRole("heading", { level: 1, name: "Projeler" })).toBeHidden();
}

test("yandaki içindekilerden sonra başka sayfaya geçince geri düğmesi bölüme döner", async ({ page, isMobile }) => {
  test.skip(isMobile, "içindekiler geniş ekranda");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("navigation", { name: "Bu sayfada" }).getByRole("link", { name: "Deneyim" }).click();
  await expect(page).toHaveURL(/\/#deneyim$/);
  await expect(page.locator("#deneyim")).toBeInViewport();
  await leaveAndGoBack(page, isMobile);
  await expect(page.locator("#deneyim")).toBeInViewport();
});

test("tanıtımdaki iletişim düğmesinden sonra geri düğmesi ana sayfaya döner", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator('main a[href="#iletisim"]').first().click();
  await expect(page).toHaveURL(/\/#iletisim$/);
  await expect(page.locator("#iletisim")).toBeInViewport();
  await leaveAndGoBack(page, isMobile);
  await expect(page.locator("#iletisim")).toBeInViewport();
});

test("telefonda yazının içindekilerinden sonra geri düğmesi yazıya döner", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/yazilar/rag-belge-asistani");
  await page.waitForLoadState("networkidle");
  await page.getByText("İçindekiler", { exact: true }).click();
  const last = page.getByRole("navigation", { name: "İçindekiler" }).getByRole("link").last();
  const target = page.locator(`[id="${decodeURIComponent((await last.getAttribute("href"))!.slice(1))}"]`);
  await last.click();
  await expect(target).toBeInViewport();
  await leaveAndGoBack(page, isMobile);
  await expect(target).toBeInViewport();
});

test("telefonda uzun yazının başında kapalı içindekiler var", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/yazilar/rag-belge-asistani");
  await page.waitForLoadState("networkidle");
  const contents = page.getByRole("navigation", { name: "İçindekiler" });
  await expect(contents).toBeHidden();
  await page.getByText("İçindekiler", { exact: true }).click();
  await expect(contents).toBeVisible();
  const last = contents.getByRole("link").last();
  const id = (await last.getAttribute("href"))!.slice(1);
  await last.click();
  await expect(page.locator(`[id="${decodeURIComponent(id)}"]`)).toBeInViewport();
});

test("hizmet sayfasının başındaki düğme forma götürür", async ({ page }) => {
  await page.goto("/hizmetler/yapay-zeka-ve-rag");
  await page.waitForLoadState("networkidle");
  await page.locator("main").getByRole("link", { name: "İletişime geç" }).click();
  await expect(page.locator("#yaz")).toBeInViewport();
});

for (const hash of ["surec", "yazilar"]) {
  test(`/#${hash} adresi bölümü üst menünün hemen altında açar`, async ({ page }) => {
    await page.goto(`/#${hash}`);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1200);
    const top = await page.locator(`#${hash}`).evaluate((e) => e.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(40);
    expect(top).toBeLessThan(110);
  });
}

test("ana sayfada ilk üç proje çizimiyle, kalanlar kısa satırla durur; kartın her yeri projeye götürür", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const items = page.locator("#projeler li:has(h3)");
  await expect(items).toHaveCount(7);
  await expect(items.locator(".pafta:visible")).toHaveCount(3);
  const box = async (i: number) => (await items.nth(i).boundingBox())!;
  const [one, two, three] = [await box(0), await box(1), await box(2)];
  if (isMobile) expect(three.y).toBeGreaterThanOrEqual(two.y + two.height);
  else {
    expect(one.width).toBeGreaterThan(two.width * 1.9);
    expect(three.y).toBeCloseTo(two.y, 0);
    // Yan yana iki kartın başlıkları aynı hizada
    const title = async (i: number) => (await items.nth(i).getByRole("heading").boundingBox())!.y;
    expect(await title(2)).toBeCloseTo(await title(1), 0);
    const summary = async (text: string) => (await items.getByText(text).boundingBox())!.y;
    expect(await summary("Ağ trafiği kayıtlarında")).toBeCloseTo(await summary("Üniversite ve bölüm sorularına"), 0);
  }
  // Örnek veri ve sınır uyarısı kartta da yazar
  await expect(items.filter({ hasText: "CyberGuard AI" })).toContainText("Canlı ağ trafiğine bağlı değil");
  // Bağlantı kartın üstüne yayıldığı için çizimin olduğu yere tıklanır
  const drawing = items.filter({ hasText: "CyberGuard AI" }).locator(".pafta");
  await drawing.scrollIntoViewIfNeeded();
  await drawing.click({ force: true });
  await expect(page).toHaveURL(/\/projeler\/cyberguard-ai$/);
});

test("ana sayfa %200 yazıda dar telefondan taşmaz", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
  }
});

test("sorular ana sayfa ile Hizmetler arasında bölünür, hiçbiri iki yerde durmaz", async ({ page }) => {
  const questions = () => page.locator("main:visible #sorular summary").allInnerTexts();
  await page.goto("/");
  const home = await questions();
  expect(home).toHaveLength(6);
  expect(home).toContain("Fiyatı nasıl belirliyorsun?");
  await page.locator("#sorular").getByRole("link", { name: "Diğer sorular" }).click();
  await expect(page).toHaveURL(/\/hizmetler#sorular$/);
  await expect(page.locator("main:visible #sorular")).toBeInViewport();
  const rest = await questions();
  expect(rest.length).toBeGreaterThan(0);
  expect(rest.filter((q) => home.includes(q))).toEqual([]);
});

test("ana sayfada mezuniyet ve gönüllülük bir kez yazar", async ({ page }) => {
  await page.goto("/");
  const text = await page.locator("main").innerText();
  expect(text.match(/Yönetim Bilişim Sistemleri/g)).toHaveLength(1);
  expect(text.match(/AFAD/g)).toHaveLength(1);
});

test("katkı tablosu ekran okuyucuya tek cümleyle anlatılır, telefonda son haftaları gösterir", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/(Son|Askerlikten önceki) bir yılda GitHub'da [\d.]+ katkı/).first()).toBeVisible();
  const [left, width, full] = await page.locator(".katki-kaydir").evaluate((e) => [Math.abs(e.scrollLeft), e.clientWidth, e.scrollWidth]);
  if (full > width) expect(await page.locator(".katki-kaydir").evaluate((e) => getComputedStyle(e).direction)).toBe("rtl");
  expect(left).toBeLessThanOrEqual(1);
});

test("hakkımda: deneyim becerilerden önce gelir", async ({ page }) => {
  await page.goto("/hakkimda");
  const y = async (name: string) => (await page.getByRole("heading", { name, exact: true }).boundingBox())!.y;
  expect(await y("Deneyim")).toBeLessThan(await y("Teknolojiler"));
});

test("özgeçmiş geniş ekranda üst menüde", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto("/");
  await page.getByRole("banner").getByRole("link", { name: "Özgeçmiş" }).click();
  await expect(page).toHaveURL(/\/ozgecmis$/);
  // İşverene giden belgede ziyaretçiye seslenen cümle olmaz
  await expect(page.locator("main:visible")).not.toContainText("Seni neyin yorduğunu");
});

test("içindekiler sayfa sonuna yakın tıklanan bölümü işaretler", async ({ page, isMobile }) => {
  test.skip(isMobile, "içindekiler geniş ekranda");
  // Bu yükseklikte sayfa, bölüm okuma çizgisini geçtikten sonra biter. Kayma olmasın ki geçici işaret sayılmasın.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1920, height: 1060 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const link = page.getByRole("navigation", { name: "Bu sayfada" }).getByRole("link", { name: "Merak edilenler" });
  await link.click();
  await expect(page.locator("#sorular")).toBeInViewport();
  await page.waitForTimeout(300);
  await expect(link).toHaveAttribute("aria-current", "location");
});

test("işler üç soruya göre sıralanır ve liste otomasyon formuna taşınır", async ({ page }) => {
  await page.goto("/araclar#ilkIs");
  await page.waitForLoadState("networkidle");
  const tool = page.locator("main:visible #ilkIs");
  const row = (n: number) => tool.getByRole("group", { name: `İş ${n}`, exact: true });
  await row(1).getByLabel("Ne yapılıyor").fill("Fatura kesmek");
  await row(1).getByLabel("Kaç dakika").fill("30");
  await row(2).getByLabel("Ne yapılıyor").fill("Talebi tabloya yazmak");
  for (const box of ["Kuralı net", "Bilgisi dijital", "Hatası kolay düzelir"]) await row(2).getByLabel(box).check();
  const result = tool.locator("ol").last().getByRole("listitem");
  await expect(result.first()).toContainText("Talebi tabloya yazmak");
  await expect(result.first()).toContainText("Başlamak için uygun.");
  await expect(result.last()).toContainText("Hatası pahalı");
  // Silinen satırdan sonra klavye odağı kaybolmaz
  await tool.getByRole("button", { name: "İş ekle" }).click();
  await expect(row(3).getByLabel("Ne yapılıyor")).toBeFocused();
  await row(3).getByRole("button", { name: /^Sil/ }).click();
  await expect(tool.getByRole("button", { name: "İş ekle" })).toBeFocused();
  await tool.getByRole("link", { name: "Bu listeyle bana yaz" }).click();
  await expect(page).toHaveURL(/\/hizmetler\/otomasyon#talep-automation$/);
  await expect(page.locator("main:visible form textarea[name=message]")).toHaveValue(/1\. Talebi tabloya yazmak \(haftada 50 dakika\)\n2\. Fatura kesmek/);
});

test("iki aracın notu da mesajda kalır", async ({ page }) => {
  await page.goto("/araclar");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Bu hesapla bana yaz" }).click();
  const message = page.locator("main:visible form textarea[name=message]");
  await expect(message).toHaveValue(/Yapılan iş: $/);
  await page.goBack();
  const tool = page.locator("main:visible #ilkIs");
  await tool.getByLabel("Ne yapılıyor").first().fill("Rapor hazırlamak");
  await tool.getByRole("link", { name: "Bu listeyle bana yaz" }).click();
  await expect(message).toHaveValue(/Yapılan iş:[\s\S]*1\. Rapor hazırlamak/);
});

test("iş listesinde sayı silinip yeniden yazılabilir", async ({ page }) => {
  await page.goto("/araclar#ilkIs");
  await page.waitForLoadState("networkidle");
  const tool = page.locator("main:visible #ilkIs");
  const row = tool.getByRole("group", { name: "İş 1", exact: true });
  await row.getByLabel("Ne yapılıyor").fill("Fatura kesmek");
  const minutes = row.getByLabel("Kaç dakika");
  await minutes.press("Home");
  await minutes.press("Delete");
  await minutes.press("2");
  await expect(minutes).toHaveValue("20");
  await minutes.fill("");
  await expect(tool).toContainText("sıraya girer: Fatura kesmek");
  await minutes.fill("5000");
  await minutes.blur();
  await expect(minutes).toHaveValue("600");
});

test("Hakkımda'da her aracın yanında kullanıldığı projeler yazar", async ({ page }) => {
  await page.goto("/hakkimda");
  const skills = page.locator("main:visible #teknolojiler");
  await skills.getByRole("listitem").filter({ hasText: "n8n" }).getByRole("link", { name: "Axiar One" }).last().click();
  await expect(page).toHaveURL(/\/projeler\/axiar-one$/);
});

test("ana sayfadaki hizmetler otomasyon hesabına götürür", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator("#hizmetler").getByRole("link", { name: /Hesapla/ }).click();
  await expect(page).toHaveURL(/\/araclar#otomasyon$/);
  await expect(page.locator("main:visible #otomasyon")).toBeInViewport();
});

test("belge demosu: başlık yokken yanlış kaynak, başlıkla doğrusu, cevabı yoksa bilmiyorum", async ({ page }) => {
  await page.goto("/hizmetler/yapay-zeka-ve-rag");
  await page.waitForLoadState("networkidle");
  const demo = page.locator("main:visible #kaynak");
  await expect(demo).toContainText("Yanlış belge.");
  await demo.getByLabel("Belge başlığını her parçaya ekle").check();
  await expect(demo).toContainText("Bulunan kaynak: Masraf kuralları");
  await expect(demo).not.toContainText("Yanlış belge.");
  await demo.getByRole("radio", { name: "Kreş yardımı var mı?" }).check();
  await expect(demo).toContainText("Belgelerde bu sorunun cevabı yok.");
});

test("örnek senaryo örnek olduğunu söyler, seçilince form konusu ve cümlesiyle açılır; ikinci seçim ilkinin yerine geçer", async ({ page }) => {
  await page.goto("/hizmetler");
  await page.waitForLoadState("networkidle");
  const section = page.locator("main:visible #senaryolar");
  await expect(section).toContainText("Bunlar yapılmış işler değil");
  await expect(section.getByRole("heading", { level: 3 })).toHaveCount(4);
  const form = page.locator("main:visible #talep-hizmetler");
  const message = form.locator("textarea[name=message]");
  await section.getByRole("link", { name: "Bende de böyle: Tablodan panele" }).click();
  await expect(form.locator("select[name=service]")).toHaveValue("Web uygulaması");
  await expect(message).toHaveValue("Tabloda yürüttüğümüz işi bir panele taşımak istiyorum.\n\nBizde durum şöyle: ");
  await expect(message).toBeInViewport();
  await message.fill(`${await message.inputValue()}siparişler tabloda.`);
  await section.getByRole("link", { name: /Her hafta elle hazırlanan rapor/ }).click();
  await expect(form.locator("select[name=service]")).toHaveValue("Otomasyon");
  await expect(message).toHaveValue("Elle hazırladığımız raporun kendiliğinden çıkmasını istiyorum.\n\nBizde durum şöyle: siparişler tabloda.");
});

test("hizmet sayfasındaki senaryo kendi formunu doldurur", async ({ page }) => {
  await page.goto("/en/services/security");
  await page.waitForLoadState("networkidle");
  const section = page.locator("main:visible #ornek-akis");
  await expect(section).toContainText("A made-up example");
  await section.getByRole("link", { name: /Mine is similar/ }).click();
  await expect(page.locator("main:visible #talep-security textarea[name=message]")).toHaveValue(/^I'd like to have someone check who can see what in our system\./);
});

test("işveren girişteki bağlantıyla kendi bölümüne, oradan konusu hazır forma gider", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator("main:visible section").first().getByRole("link", { name: "İşe alım yapıyorsan buradan devam et" }).click();
  await expect(page).toHaveURL(/\/hakkimda#ise-alim$/);
  const section = page.locator("main:visible #ise-alim");
  await expect(section).toBeInViewport();
  await expect(section).toContainText("İngilizce (B1)");
  await section.getByRole("link", { name: "İş teklifi yaz" }).click();
  await expect(page).toHaveURL(/\/#iletisim$/);
  const form = page.locator("main:visible #iletisim form");
  await expect(form.locator("select[name=service]")).toHaveValue("İş teklifi ya da görüşme");
  await expect(form.locator("textarea[name=message]")).toHaveValue("Bir pozisyon için görüşmek istiyorum.\n\nPozisyon: ");
});

test("özgeçmiş tek tıkla PDF olarak iner", async ({ page }) => {
  for (const [path, name, file] of [["/ozgecmis", "PDF indir", "Eyup-Zeki-Salihoglu-Ozgecmis.pdf"], ["/en/resume", "Download PDF", "Eyup-Zeki-Salihoglu-Resume.pdf"]]) {
    await page.goto(path);
    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name }).click()]);
    expect(download.suggestedFilename()).toBe(file);
    const res = await page.request.get(new URL(download.url()).pathname);
    expect(res.headers()["content-type"]).toContain("application/pdf");
  }
});
