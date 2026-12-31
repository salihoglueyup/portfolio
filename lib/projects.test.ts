import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { RESUME_PROJECTS } from "./data/oneCikan";
import { getProjects, projectLinksNote, projectNote } from "./projects";

const roots: string[] = [];

/** Verilen dosyalarla geçici bir content/projeler klasörü kurar. */
function site(files: Record<string, string>) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "projeler-"));
  roots.push(root);
  const dir = path.join(root, "content", "projeler");
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), body);
  return root;
}

function mdx(extra: Record<string, unknown> = {}, body = "") {
  const front = { title: "Deneme", summary: "Kısa özet", tags: ["Web"], ...extra };
  const yaml = Object.entries(front)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join("\n");
  return `---\n${yaml}\n---\n${body}`;
}

afterEach(() => {
  for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true });
});

describe("getProjects", () => {
  it("taslakları ve _ ile başlayan dosyaları atlar, order'a göre sıralar", () => {
    const root = site({
      "_sablon.mdx": mdx(),
      "taslak.mdx": mdx({ draft: true }),
      "ikinci.mdx": mdx({ order: 20 }),
      "birinci.mdx": mdx({ order: 10 }),
    });
    expect(getProjects("tr", root).map((p) => p.slug)).toEqual(["birinci", "ikinci"]);
  });

  it("şirket projesinde depo linkini göstermez", () => {
    const root = site({ "is.mdx": mdx({ type: "şirket", repoUrl: "https://example.com/depo" }) });
    expect(getProjects("tr", root)[0].repoUrl).toBeUndefined();
  });

  it.each([
    ["uzun özet", { summary: "a".repeat(161) }, /160 karakteri/],
    ["bilinmeyen etiket", { tags: ["Oyun"] }, /tags şunlardan biri/],
    ["etiketsiz proje", { tags: [] }, /en az bir etiket/],
    ["olmayan kapak", { cover: "/yok.webp", coverAlt: "x" }, /kapak görseli bulunamadı/],
    ["alt metinsiz kapak", { cover: "/yok.webp" }, /coverAlt zorunlu/],
  ])("hatalı dosyada durur: %s", (_name, extra, message) => {
    expect(() => getProjects("tr", site({ "a.mdx": mdx(extra) }))).toThrow(message);
  });

  it("yayındaki gerçek proje dosyaları geçerlidir", () => {
    expect(getProjects().length).toBeGreaterThan(0);
  });

  it("kodu kapalı projelerin satırında canlı ya da açık kod yazmaz", () => {
    for (const locale of ["tr", "en"] as const)
      for (const project of getProjects(locale).filter((p) => ["axiar-one", "carbontrace"].includes(p.slug)))
        expect(projectLinksNote(locale, project), project.slug).toBe("");
  });

  it("satırdaki bilgi: alanı, canlısı ve kodu", () => {
    const project = { tags: ["Web" as const], type: undefined, liveUrl: "https://a.b", repoUrl: "https://c.d" };
    expect(projectNote("tr", project)).toBe("Web · canlı · kodu açık");
    expect(projectNote("tr", { ...project, liveUrl: undefined, repoUrl: undefined })).toBe("Web");
  });

  it("bu sitenin hız tablosundaki sınırlar CI'daki bütçeyle aynı, ölçümler sınırın içinde", () => {
    const rules = JSON.parse(fs.readFileSync("lighthouserc.json", "utf8")).ci.assert.assertions;
    const limits = [
      rules["categories:performance"][1].minScore * 100,
      rules["largest-contentful-paint"][1].maxNumericValue / 1000,
      rules["resource-summary:script:size"][1].maxNumericValue / 1000,
      rules["resource-summary:font:size"][1].maxNumericValue / 1000,
    ];
    const number = (cell: string) => Number(cell.replace(",", ".").match(/[\d.]+/)![0]);
    for (const dir of ["projeler", "projects"]) {
      const text = fs.readFileSync(`content/${dir}/portfolyo.mdx`, "utf8");
      const rows = [...text.matchAll(/^\|(?!-)(.+)\|$/gm)].slice(1).map(([, row]) => row.split("|").slice(1).map(number));
      expect(rows.map(([limit]) => limit), dir).toEqual(limits);
      rows.forEach(([limit, ...values], i) => values.forEach((v) => (i === 0 ? expect(v).toBeGreaterThanOrEqual(limit) : expect(v).toBeLessThanOrEqual(limit))));
    }
  });

  it("her Türkçe projenin İngilizce karşılığı vardır", () => {
    expect(getProjects("en").map((p) => p.slug)).toEqual(getProjects("tr").map((p) => p.slug));
  });
});

describe("özgeçmişteki projeler", () => {
  it.each(["tr", "en"] as const)("%s: listedeki her proje ve basılacak satır var", (locale) => {
    const projects = getProjects(locale);
    for (const { slug, lines } of RESUME_PROJECTS) {
      const project = projects.find((p) => p.slug === slug);
      expect(project, slug).toBeDefined();
      for (const i of lines) expect(project!.highlights[i], `${slug} ${i}`).toBeTruthy();
    }
  });
});

describe("sınırlar kutusu", () => {
  it.each(["projeler", "projects"])("%s: bölüm tek paragraftır, yoksa uyarının devamı vurgulu kutunun dışında kalır", (dir) => {
    const files = fs.readdirSync(`content/${dir}`).filter((f) => f.endsWith(".mdx") && !f.startsWith("_"));
    const sections = files.flatMap((f) => {
      const text = fs.readFileSync(`content/${dir}/${f}`, "utf8").replace(/\r\n/g, "\n");
      const body = text.match(/^## (?:Sınırlar|Limitations)\n+([\s\S]*?)(?=\n## |$(?![\s\S]))/m)?.[1].trim();
      return body ? [{ f, body }] : [];
    });
    expect(sections.length).toBeGreaterThan(0);
    for (const { f, body } of sections) expect(body, f).not.toContain("\n\n");
  });
});
