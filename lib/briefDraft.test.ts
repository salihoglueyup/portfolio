import { describe, expect, it, vi } from "vitest";
import { mergeDraft, onDraft, sendDraft, takeDraft } from "./briefDraft";

const draft = { source: "hesap" as const, target: "talep-automation", service: "Otomasyon", note: "Yılda 77 saat.", prompt: "Yapılan iş:" };

describe("form taslağı", () => {
  it("boş mesaja notu ve devam satırını koyar", () => {
    expect(mergeDraft("  ", draft)).toBe("Yılda 77 saat.\n\nYapılan iş: ");
  });

  it("yazılmış metni korur, notu sona ekler", () => {
    expect(mergeDraft("Fatura giriyoruz.\n", draft)).toBe("Fatura giriyoruz.\n\nYılda 77 saat.");
  });

  it("mesajda zaten olan cümleyi ikinci kez yazmaz", () => {
    expect(mergeDraft("Yılda 77 saat. ", draft)).toBe("Yılda 77 saat.\n\nYapılan iş: ");
    expect(mergeDraft("Merhaba. Yılda 77 saat. Fatura.", draft)).toBe("Merhaba. Yılda 77 saat. Fatura.");
  });

  it("yeni hesap eski notun yerine geçer, yazılan devam eder", () => {
    const first = `${mergeDraft("", draft)}fatura`;
    expect(mergeDraft(first, { ...draft, note: "Yılda 90 saat, $& değil." }, draft.note)).toBe("Yılda 90 saat, $& değil.\n\nYapılan iş: fatura");
  });

  it("başka aracın notu öncekinin yerine geçmez, sona eklenir", () => {
    const first = `${mergeDraft("", draft)}fatura`;
    expect(mergeDraft(first, { note: "İşler: 1. Rapor", prompt: "Araçlar:" })).toBe("Yılda 77 saat.\n\nYapılan iş: fatura\n\nİşler: 1. Rapor");
  });

  it("taslak bir kez alınır ve dinleyiciye haber verilir", () => {
    const listener = vi.fn();
    const stop = onDraft(listener);
    sendDraft(draft);
    stop();
    sendDraft(draft);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(takeDraft()).toBeUndefined();
    expect(takeDraft("talep-ai")).toBeUndefined();
    expect(takeDraft("talep-automation")).toEqual(draft);
    expect(takeDraft("talep-automation")).toBeUndefined();
  });
});
