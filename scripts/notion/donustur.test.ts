import { describe, expect, it } from "vitest";
import { guvenliMdx, yaziDosyasi } from "./donustur.mjs";

describe("Notion → MDX", () => {
  it("ifade ve etiketleri kaçışlar, kod bloğuna dokunmaz", () => {
    const { govde } = guvenliMdx("Metin {process.env.GIZLI} ve <script>alert(1)</script> burada.\n\n```js\nconst a = {b: 1} < 2;\n```\n\nSatır içi `{x}` kalır.");
    expect(govde).toContain("\\{process.env.GIZLI\\}");
    expect(govde).not.toContain("<script>");
    expect(govde).toContain("const a = {b: 1} < 2;");
    expect(govde).toContain("`{x}`");
  });

  it("Notion etiketlerini ve görselleri atar, ilk H1'i kaldırır", () => {
    const { govde, uyarilar } = guvenliMdx('# Başlık\n\n<callout icon="💡">Not</callout>\n\n![Şema](https://s3.example/x.png)\n\nKırmızı{color="red"}');
    expect(govde).toBe("Not\n\n*Şema*\n\nKırmızı");
    expect(uyarilar).toHaveLength(1);
  });

  it("ön bilgiyi doğrular ve geçerli dosya üretir", () => {
    const tamam = yaziDosyasi({ baslik: 'RAG "nedir"', slug: "rag-nedir", ozet: "Kısa özet", tarih: "2026-12-14", proje: "", etiketler: ["AI"], markdown: "x".repeat(250) });
    expect(tamam.icerik).toContain('title: "RAG \\"nedir\\""');
    expect(tamam.icerik).not.toContain("project:");
    expect(tamam.icerik).toContain('tags: ["AI"]');
    const hatali = yaziDosyasi({ baslik: "", slug: "Büyük Harf", ozet: "y".repeat(161), tarih: "", proje: "", markdown: "" });
    expect(hatali.hatalar).toHaveLength(5); // başlık, slug, özet uzunluğu, tarih, etiket
  });
});
