import { expect, test } from "@playwright/test";
import { allPages } from "@/lib/pages";
import { atlanirMi, kirikMi } from "../scripts/izleme/baglanti-kurallari.mjs";

// Kırık bağlantı taraması: her sayfadaki bağlantılar toplanır.
// Site içi bağlantılar 200 olmalı; dış bağlantıların kuralları scripts/izleme/baglanti-kurallari.mjs'te
// (canlı sitedeki haftalık tarama da aynılarını kullanır).
test("site içi ve dış bağlantılar çalışıyor", async ({ page, request, baseURL }) => {
  test.setTimeout(180_000);
  const internal = new Set<string>();
  const external = new Set<string>();

  for (const path of allPages().flatMap((p) => [p.tr, p.en])) {
    await page.goto(path);
    const hrefs = await page.locator("a[href]").evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.protocol === "mailto:") continue;
      if (url.origin === new URL(baseURL!).origin) internal.add(url.pathname);
      else if (url.protocol.startsWith("http")) external.add(url.origin + url.pathname);
    }
  }

  const broken: string[] = [];
  for (const path of internal) {
    const res = await request.get(path);
    if (res.status() !== 200) broken.push(`${res.status()} ${path}`);
  }
  for (const url of external) {
    if (atlanirMi(url)) continue;
    const res = await request.get(url, { failOnStatusCode: false, timeout: 15_000 }).catch(() => null);
    if (res && kirikMi(res.status())) broken.push(`${res.status()} ${url}`);
  }
  expect(broken).toEqual([]);
});
