import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { fener } from "./data/fenerler";
import { getProjects } from "./projects";

describe("kâğıt fenerler", () => {
  it.each(["tr", "en"] as const)("%s: öne çıkan her projenin feneri var", (locale) => {
    for (const project of getProjects(locale).filter((p) => p.featured)) expect(fs.existsSync(`public${fener(project.slug)}`), project.slug).toBe(true);
  });

  it("sahnenin kullandığı her dosya yerinde", () => {
    const kaynak = fs.readFileSync("app/globals.css", "utf8") + fs.readFileSync("components/ui/BogazFilmi.tsx", "utf8");
    const dosyalar = new Set(kaynak.match(/\/sahne\/v1\/[\w-]+\.\w+/g));
    expect(dosyalar.size).toBe(8);
    for (const dosya of dosyalar) expect(fs.existsSync(`public${dosya}`), dosya).toBe(true);
  });
});
