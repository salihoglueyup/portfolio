import { describe, expect, it } from "vitest";
import { markdownFor } from "./markdown";
import { allPages, markdownPath } from "./pages";

describe("Markdown sürümleri", () => {
  it("sitedeki her sayfanın iki dilde Markdown sürümü vardır", () => {
    for (const page of allPages()) {
      expect(markdownFor(page.tr, "once"), page.tr).toBeTruthy();
      expect(markdownFor(page.en, "once"), page.en).toBeTruthy();
    }
  });

  it("proje sayfası başlık, özet, metin ve sayfa adresini içerir; demo etiketi içermez", () => {
    const md = markdownFor("/projeler/cyberguard-ai", "once")!;
    expect(md).toMatch(/^# CyberGuard AI/);
    expect(md).toContain("## Sınırlar");
    expect(md).toContain("Sayfa: https://salihoglueyup.vercel.app/projeler/cyberguard-ai");
    expect(markdownFor("/yazilar/cyberguard-olcum-hatasi", "once")).not.toContain("<LeakDemo");
  });

  it("Hizmetler sayfası kendi sorularını da içerir", () => {
    expect(markdownFor("/hizmetler", "once")).toContain("## Bir proje nasıl ilerliyor?");
    expect(markdownFor("/en/services", "once")).toContain("## How does a project run?");
  });

  it("özgeçmiş kendi resmî tanıtımını kullanır, ziyaretçiye seslenmez", () => {
    expect(markdownFor("/ozgecmis", "once")).not.toContain("Seni neyin yorduğunu");
    expect(markdownFor("/hakkimda", "once")).toContain("Seni neyin yorduğunu");
  });

  it("bilinmeyen adreste null döner; adres eşlemesi doğru", () => {
    expect(markdownFor("/yok", "once")).toBeNull();
    expect(markdownPath("/")).toBe("/index.md");
    expect(markdownPath("/en/blog")).toBe("/en/blog.md");
  });
});
