import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { flowText, flows, getFlow } from "./data/flows";
import { markdownFor } from "./markdown";
import { CONTENT, getProjects } from "./projects";

const shape = (slug: string, locale: "tr" | "en") => {
  const { lanes, continues } = getFlow(slug, locale);
  return { continues, lanes: lanes.map((l) => ({ unordered: l.unordered, title: Boolean(l.title), keys: l.steps.map((s) => Boolean(s.key)) })) };
};

describe("proje akışları", () => {
  it("iki dilde aynı yapıdadır", () => {
    for (const slug of Object.keys(flows)) expect(shape(slug, "en"), slug).toEqual(shape(slug, "tr"));
  });

  it.each(["tr", "en"] as const)("%s: her akış kendi proje sayfasında, doğru dille gösterilir", (locale) => {
    for (const { slug } of getProjects(locale)) {
      const body = fs.readFileSync(path.join("content", CONTENT[locale].dir, `${slug}.mdx`), "utf8");
      const tags = body.match(/<Akis[^>]*>/g) ?? [];
      expect(tags, slug).toEqual(flows[slug] ? [`<Akis proje="${slug}" locale="${locale}" />`] : []);
    }
  });

  it("düz metinde sıra okla, bağımsız servisler noktalı virgülle yazılır", () => {
    expect(flowText("cyberguard-ai", "tr")).toContain("Dizilere ayırma (10 kayıtlık pencereler) → Evrişim katmanı");
    expect(flowText("universite-bilgi-sistemi", "tr")).toContain("Yardımcı servisler: Redis (önbellek); RabbitMQ");
    expect(markdownFor("/projeler/univercity")).toContain("En yakın 5 parça (benzerlik araması) → Gemini yanıt yazar");
  });

  it("şerit başına en fazla bir adım vurgulanır", () => {
    for (const [slug, byLocale] of Object.entries(flows))
      for (const { lanes } of Object.values(byLocale))
        for (const lane of lanes) expect(lane.steps.filter((s) => s.key).length, slug).toBeLessThanOrEqual(1);
  });

  it("bilinmeyen projede durur", () => {
    expect(() => getFlow("yok", "tr")).toThrow(/akışı yok/);
  });
});
