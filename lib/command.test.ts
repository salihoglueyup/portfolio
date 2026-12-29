import { describe, expect, it } from "vitest";
import { filterCommands, normalize } from "./command";

const items = [
  { group: "Sayfalar", label: "Özgeçmiş", href: "/ozgecmis" },
  { group: "Hizmetler", label: "Güvenlik", href: "/hizmetler/guvenlik" },
  { group: "Projeler", label: "CyberGuard AI", hint: "Güvenlik, AI", href: "/projeler/cyberguard-ai" },
];

describe("hızlı geçiş araması", () => {
  it("Türkçe işaretleri yok sayar", () => {
    expect(normalize("İŞLEM Iğdır")).toBe("islem igdir");
    expect(filterCommands(items, "ozgec").map((i) => i.href)).toEqual(["/ozgecmis"]);
  });

  it("tüm kelimeler eşleşmeli; boş arama hepsini döndürür", () => {
    expect(filterCommands(items, "guvenlik cyber").map((i) => i.href)).toEqual(["/projeler/cyberguard-ai"]);
    expect(filterCommands(items, "  ")).toHaveLength(3);
  });

  it("adında geçen, yalnızca içeriğinde geçenden önce gelir", () => {
    expect(filterCommands([...items].reverse(), "guvenlik").map((i) => i.href)).toEqual(["/hizmetler/guvenlik", "/projeler/cyberguard-ai"]);
  });
});
