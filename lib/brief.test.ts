import { describe, expect, it } from "vitest";
import { briefBody, briefMailto, cleanRef, cleanSource, validateBrief } from "./brief";

const brief = { service: "Otomasyon", name: "Ayşe", email: "", company: "", message: "Faturaları elle giriyoruz & çok sürüyor.", timeline: "", budget: "" };

describe("teklif e-postası", () => {
  it("konu ve gövdeyi kodlar, boş alanları atlar", () => {
    const url = new URL(briefMailto("tr", "a@b.co", brief));
    expect(url.protocol).toBe("mailto:");
    expect(url.searchParams.get("subject")).toBe("Proje talebi · Otomasyon · Ayşe");
    const body = url.searchParams.get("body")!;
    expect(body).toContain("Konu: Otomasyon");
    expect(body).toContain("& çok sürüyor.");
    expect(body).not.toContain("Bütçe");
  });

  it("İngilizce etiket kullanır", () => {
    const url = new URL(briefMailto("en", "a@b.co", { ...brief, budget: "flexible" }));
    expect(url.searchParams.get("body")).toContain("Budget: flexible");
  });
});

describe("form doğrulama", () => {
  it("kısa açıklama, uzun alan ve hatalı e-postayı yakalar", () => {
    expect(validateBrief({ message: "kısa" }, false).errors).toEqual(["message"]);
    expect(validateBrief({ ...brief, name: "x".repeat(81) }, false).errors).toEqual(["length"]);
    expect(validateBrief({ ...brief, message: "x".repeat(1201) }, false).errors).toEqual(["length"]);
    expect(validateBrief(brief, true).errors).toEqual(["email"]);
    expect(validateBrief({ ...brief, email: "a@b" }, false).errors).toEqual(["email"]);
  });

  it("geçerli girişi temizler; metin olmayan değerleri boş sayar", () => {
    const { brief: b, errors } = validateBrief({ ...brief, email: " a@b.co ", budget: 5 as unknown as string }, true);
    expect(errors).toEqual([]);
    expect(b.email).toBe("a@b.co");
    expect(b.budget).toBe("");
  });
});

describe("geldiğim sayfa", () => {
  const brief = { service: "Otomasyon", message: "Faturaları her ay elle giriyoruz, otomatikleşsin istiyoruz." };

  it("mesajın sonuna sayfa ve kaynak eklenir", () => {
    const { brief: b } = validateBrief({ ...brief, source: "/yazilar/kucuk-isletmede-otomasyon (linkedin)" }, false);
    expect(briefBody("tr", b).endsWith("Yazdığım sayfa: /yazilar/kucuk-isletmede-otomasyon (linkedin)")).toBe(true);
    expect(briefBody("en", { ...b, source: "/en/services/automation" })).toContain("Sent from: /en/services/automation");
  });

  it("sayfa bilgisi yoksa satır da yok", () => {
    expect(briefBody("tr", validateBrief(brief, false).brief)).not.toContain("Yazdığım sayfa");
  });

  it("site dışı ya da bozuk değerler atılır, hata vermez", () => {
    for (const bad of ["https://kotu.example/x", "javascript:alert(1)", "/x\nKonu: sahte", "/" + "a".repeat(200), 42])
      expect(cleanSource(bad), String(bad)).toBe("");
    expect(cleanSource("/hizmetler/otomasyon (LinkedIn)")).toBe("/hizmetler/otomasyon (linkedin)");
    expect(cleanRef("github")).toBe("github");
    expect(cleanRef("<script>")).toBe("");
    expect(validateBrief({ ...brief, source: "https://kotu.example" }, false).errors).toEqual([]);
  });
});
