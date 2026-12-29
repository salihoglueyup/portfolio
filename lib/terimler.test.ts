import { describe, expect, it } from "vitest";
import { getPosts } from "./posts";
import { getProjects } from "./projects";
import { terimler } from "./terimler";

describe("aramaya giren teknik terimler", () => {
  it("kısaltmaları ve teknik adları bir kez alır, düz kelimeleri almaz", () => {
    expect(terimler("Bir LSTM modeli, LSTM'in girdisi ve MeiliSearch. Next.js ile İstanbul'da JWT-tabanlı giriş.")).toEqual(["LSTM", "MeiliSearch", "Next.js", "JWT"]);
  });

  it("kod bloğunu, bağlantı adresini ve bileşen etiketini saymaz", () => {
    expect(terimler("```ts\nconst API = 1;\n```\n<Akis proje=\"X\" /> [not](https://ornek.com/ADR-003)")).toEqual([]);
  });

  it("çoğulu tekile indirir, listedeki adları ve n8n'i ekle birlikte de bulur", () => {
    expect(terimler("PDFs and URLs. n8n ile Kubernetes, Ollama'yı kurdum. Bir hafta, 3 kez.")).toEqual(["PDF", "URL", "n8n", "Kubernetes", "Ollama"]);
  });

  it.each(["tr", "en"] as const)("%s: projede ve yazıda geçen terim bulunur", (locale) => {
    expect(getProjects(locale).find((p) => p.slug === "cyberguard-ai")!.terms).toContain("LSTM");
    expect(getProjects(locale).find((p) => p.slug === "carbontrace")!.terms).toContain("CBAM");
    expect(getPosts(locale).find((p) => p.slug === "rag-belge-asistani" || p.title.includes("RAG"))!.terms).toContain("PDF");
  });
});
