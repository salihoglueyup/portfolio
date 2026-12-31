import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { flowText, flows, getFlow, getHub, hubs } from "./data/flows";
import { servicesByLocale } from "./data/services";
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
    expect(markdownFor("/projeler/univercity", "once")).toContain("En yakın 5 parça (benzerlik araması) → Gemini yanıt yazar");
  });

  it("şerit başına en fazla bir adım vurgulanır", () => {
    for (const [slug, byLocale] of Object.entries(flows))
      for (const { lanes } of Object.values(byLocale))
        for (const lane of lanes) expect(lane.steps.filter((s) => s.key).length, slug).toBeLessThanOrEqual(1);
  });

  it.each(["tr", "en"] as const)("%s: her hizmetin akışı vardır, düz metin sürümünde de geçer", (locale) => {
    for (const service of servicesByLocale[locale]) expect(getFlow(service.flow, locale).lanes.length, service.id).toBeGreaterThan(0);
    expect(markdownFor("/hizmetler/guvenlik", "once")).toContain("Bu kayıt ona açık mı? (yetki kontrolü) → Yanıt ya da ret");
  });

  it("çizim altı açıklamaları kısadır", () => {
    for (const [slug, byLocale] of [...Object.entries(flows), ...Object.entries(hubs)])
      for (const { label } of Object.values(byLocale)) expect(label.length, `${slug}: ${label}`).toBeLessThanOrEqual(130);
  });

  it("bilinmeyen projede durur", () => {
    expect(() => getFlow("yok", "tr")).toThrow(/akışı yok/);
  });
});

describe("merkez şemaları", () => {
  it.each(["tr", "en"] as const)("%s: her şema kendi proje sayfasında, doğru dille gösterilir", (locale) => {
    for (const { slug, highlights } of getProjects(locale)) {
      const body = fs.readFileSync(path.join("content", CONTENT[locale].dir, `${slug}.mdx`), "utf8");
      expect(body.match(/<Merkez[^>]*>/g) ?? [], slug).toEqual(hubs[slug] ? [`<Merkez proje="${slug}" locale="${locale}" />`] : []);
      // Ana sayfadaki kartta ve proje sayfasında üç rol maddesi
      if (hubs[slug]) expect(highlights, slug).toHaveLength(3);
      expect(Boolean(hubs[slug]) !== Boolean(flows[slug]), slug).toBe(true);
    }
  });

  it("iki dilde aynı sayıda parça vardır, düz metinde cümle olarak geçer", () => {
    for (const { tr, en } of Object.values(hubs)) expect([en.parts.length, en.outside.length]).toEqual([tr.parts.length, tr.outside.length]);
    expect(markdownFor("/projeler/axiar-one", "once")).toContain(getHub("axiar-one", "tr").label);
  });
});
