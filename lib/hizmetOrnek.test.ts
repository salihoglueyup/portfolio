import { describe, expect, it } from "vitest";
import { servicesByLocale } from "./data/services";
import { getProjects } from "./projects";

describe("hizmet örnekleri", () => {
  it.each(["tr", "en"] as const)("%s: her hizmetin örnek projesi var ve etiketini taşıyor", (locale) => {
    const projects = getProjects(locale);
    for (const service of servicesByLocale[locale]) {
      expect(projects.find((p) => p.slug === service.example)?.tags, service.id).toContain(service.tag);
    }
  });
});
