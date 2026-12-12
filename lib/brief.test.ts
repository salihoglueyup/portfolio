import { describe, expect, it } from "vitest";
import { briefMailto } from "./brief";

const brief = { service: "Otomasyon", name: "Ayşe", company: "", message: "Faturaları elle giriyoruz & çok sürüyor.", timeline: "", budget: "" };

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
