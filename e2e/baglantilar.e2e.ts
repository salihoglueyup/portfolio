import { expect, test } from "@playwright/test";
import { allPages } from "@/lib/pages";

// Kırık bağlantı taraması: her sayfadaki bağlantılar toplanır.
// Site içi bağlantılar 200 olmalı; dış bağlantılarda yalnızca "yok" (404/410) hata sayılır,
// çünkü bazı siteler (ör. LinkedIn) otomatik istekleri engeller.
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
    if (url.includes("linkedin.com")) continue;
    const res = await request.get(url, { failOnStatusCode: false, timeout: 15_000 }).catch(() => null);
    if (res && [404, 410].includes(res.status())) broken.push(`${res.status()} ${url}`);
  }
  expect(broken).toEqual([]);
});
