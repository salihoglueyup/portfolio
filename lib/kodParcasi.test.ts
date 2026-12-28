import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Proje sayfalarındaki "Koddan bir parça" bölümü: bağlantı tam commit numarasına sabitlenir, satırlar kaymaz.
const files = ["projeler", "projects"].flatMap((dir) =>
  fs
    .readdirSync(path.join("content", dir))
    .filter((name) => name.endsWith(".mdx") && !name.startsWith("_"))
    .map((name) => ({ dir, name, body: fs.readFileSync(path.join("content", dir, name), "utf8").replace(/\r/g, "") })),
);
const sections = files.flatMap(({ dir, name, body }) => {
  const text = body.match(/^## (?:Koddan bir parça|A piece of the code)\n([\s\S]*?)(?=^## )/m)?.[1];
  return text ? [{ id: `${dir}/${name}`, name, code: text.match(/^```\w+ title="[^"]+"\n([\s\S]*?)\n```$/m)?.[1] ?? "", link: text.match(/\((https:\/\/github\.com[^)]+)\)/)?.[1] ?? "" }] : [];
});

describe("koddan parçalar", () => {
  it.each(sections)("$id: kısa, bağlantısı tam commit numaralı ve satır aralığı kod kadar", ({ code, link }) => {
    const [, from, to] = link.match(/\/blob\/[0-9a-f]{40}\/[\w./]+#L(\d+)-L(\d+)$/) ?? [];
    expect(from, link).toBeDefined();
    const lines = code.split("\n").length;
    expect(Number(to) - Number(from) + 1).toBe(lines);
    expect(lines).toBeLessThanOrEqual(15);
  });

  it("iki dilde aynı kod var", () => {
    const by = (dir: string) => Object.fromEntries(sections.filter((s) => s.id.startsWith(dir)).map((s) => [s.name, s.code + s.link]));
    expect(by("projects")).toEqual(by("projeler"));
  });
});
