import { expect, test } from "@playwright/test";

// Anahtar yokken sunucu özellikleri kapalı ve güvenli hata döner.
test.describe("anahtarsız API", () => {
  for (const route of ["iletisim", "sor", "goruntulenme"]) {
    test(`/api/${route} 503 döner`, async ({ request }) => {
      const res = await request.post(`/api/${route}`, { data: {} });
      expect(res.status()).toBe(503);
    });
  }

  test("GET isteği kabul edilmez", async ({ request }) => {
    expect((await request.get("/api/iletisim")).status()).toBe(405);
  });
});

test("Markdown sürümleri ve makine dosyaları", async ({ request }) => {
  for (const path of ["/index.md", "/en/projects/univercity.md", "/hizmetler/otomasyon.md"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"]).toContain("text/markdown");
  }
  for (const path of ["/llms.txt", "/en/llms-full.txt", "/rss.xml", "/sitemap.xml", "/robots.txt", "/.well-known/security.txt"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
  expect((await request.get("/projeler/olmayan.md")).status()).toBe(404);
});

test("security.txt'nin süresi hep ileride", async ({ request }) => {
  const res = await request.get("/.well-known/security.txt");
  expect(res.headers()["content-type"]).toContain("text/plain");
  expect(Date.parse((await res.text()).match(/^Expires: (.+)$/m)![1])).toBeGreaterThan(Date.now() + 60 * 86_400_000);
});

test("güvenlik başlıkları", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["cross-origin-opener-policy"]).toBeTruthy();
});
