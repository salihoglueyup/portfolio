import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { RENKLER, acikSurum, semalar } from "./sema-acik.mjs";

describe("açık tema şemaları", () => {
  it("renkleri tek geçişte eşler (zincirleme değiştirme yok)", () => {
    expect(acikSurum('<rect fill="#030812"/><text fill="#F2F7FC"/>')).toBe('<rect fill="#f6f8fb"/><text fill="#0b1220"/>');
  });

  it("her şemanın açık sürümü var ve günceli", () => {
    for (const dosya of semalar()) {
      const acik = dosya.replace(/\.svg$/, ".acik.svg");
      expect(fs.existsSync(acik), `${acik} yok: node scripts/sema-acik.mjs`).toBe(true);
      expect(fs.readFileSync(acik, "utf8"), `${acik} eski: node scripts/sema-acik.mjs`).toBe(acikSurum(fs.readFileSync(dosya, "utf8")));
    }
  });

  it("açık sürümde koyu paletten renk kalmaz", () => {
    for (const dosya of semalar()) {
      const acik = fs.readFileSync(dosya.replace(/\.svg$/, ".acik.svg"), "utf8").toLowerCase();
      for (const koyu of Object.keys(RENKLER)) expect(acik).not.toContain(koyu);
    }
  });
});
