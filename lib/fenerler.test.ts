import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { fener, hizmetFeneri } from "./data/fenerler";
import { servicesByLocale } from "./data/services";
import { getProjects } from "./projects";

describe("kâğıt fenerler", () => {
  it.each(["tr", "en"] as const)("%s: her projenin ve her hizmetin feneri var", (locale) => {
    for (const project of getProjects(locale)) expect(fs.existsSync(`public${fener(project.slug)}`), project.slug).toBe(true);
    for (const { id } of servicesByLocale[locale]) expect(fs.existsSync(`public${hizmetFeneri(id)}`), id).toBe(true);
  });

  it("sahnenin kullandığı her dosya yerinde", () => {
    const kaynak = fs.readFileSync("app/globals.css", "utf8") + fs.readFileSync("components/ui/BogazFilmi.tsx", "utf8");
    const dosyalar = new Set(kaynak.match(/\/sahne\/v1\/[\w-]+\.\w+/g));
    expect(dosyalar.size).toBe(8);
    for (const dosya of dosyalar) expect(fs.existsSync(`public${dosya}`), dosya).toBe(true);
  });
});
