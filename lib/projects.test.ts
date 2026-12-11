import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { getProjects } from "./projects";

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

  it("gövdeden sorunu ve rol maddelerini okur, yorumları atar", () => {
    const body = "\n## Problem\n\n{/* not */}\n\nVeri **dağınık**.\n\n## Benim rolüm\n\n- Tasarladım\n- Geliştirdim\n";
    const [project] = getProjects("tr", site({ "a.mdx": mdx({}, body) }));
    expect(project.problem).toBe("Veri dağınık.");
    expect(project.highlights).toEqual(["Tasarladım", "Geliştirdim"]);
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

  it("üçten fazla öne çıkan projeyi reddeder", () => {
    const files = Object.fromEntries([1, 2, 3, 4].map((i) => [`p${i}.mdx`, mdx({ featured: true })]));
    expect(() => getProjects("tr", site(files))).toThrow(/en fazla 3/);
  });

  it("yayındaki gerçek proje dosyaları geçerlidir", () => {
    expect(getProjects().length).toBeGreaterThan(0);
  });

  it("her Türkçe projenin İngilizce karşılığı vardır", () => {
    expect(getProjects("en").map((p) => p.slug)).toEqual(getProjects("tr").map((p) => p.slug));
  });
});
