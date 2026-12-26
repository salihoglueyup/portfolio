import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { allPages } from "@/lib/pages";

// Her sayfa iki dilde ve iki temada WCAG 2.1 AA kurallarına göre taranır.
// Animasyonlar kapalı (hareket azaltma), böylece yarı saydam geçiş anları yanlış kontrast hatası vermez.
const pages = allPages().flatMap((p) => [p.tr, p.en]);

test.describe("erişilebilirlik", () => {
  test.skip(({ isMobile }) => isMobile, "masaüstünde bir kez taranır");

  for (const theme of ["dark", "light"] as const) {
    for (const path of pages) {
      test(`${theme} ${path}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.addInitScript((t) => localStorage.setItem("tema", t), theme);
        await page.goto(path);
        // Kapalı satırların içi de taransın
        await page.locator("details").evaluateAll((rows) => rows.forEach((row) => ((row as HTMLDetailsElement).open = true)));
        const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const summary = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
        expect(summary).toEqual([]);
      });
    }
  }
});
