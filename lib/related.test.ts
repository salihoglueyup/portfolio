import { describe, expect, it } from "vitest";
import { servicesByLocale } from "./data/services";
import { getProjects } from "./projects";
import { neighbours, postsForProject, postsForService, servicesForProject } from "./related";

describe("iç bağlantılar", () => {
  it("her etiketin bir hizmeti vardır, her projenin en az bir hizmeti olur", () => {
    for (const project of getProjects("tr")) expect(servicesForProject("tr", project).length).toBeGreaterThan(0);
  });

  it("CyberGuard yazısı projesine ve güvenlik hizmetine bağlanır", () => {
    expect(postsForProject("tr", "cyberguard-ai").map((p) => p.slug)).toContain("cyberguard-olcum-hatasi");
    const security = servicesByLocale.en.find((s) => s.tag === "Güvenlik")!;
    expect(postsForService("en", security).map((p) => p.slug)).toContain("cyberguard-olcum-hatasi");
  });

  it("önceki ve sonraki proje uçlarda başa sarar", () => {
    const list = getProjects("tr");
    expect(neighbours("tr", list[0].slug).prev.slug).toBe(list.at(-1)!.slug);
    expect(neighbours("tr", list.at(-1)!.slug).next.slug).toBe(list[0].slug);
  });
});

describe("yazı komşuları", () => {
  it("en yeni yazının sonraki, en eskinin önceki komşusu yok", async () => {
    const { getPosts } = await import("./posts");
    const { postNeighbours } = await import("./related");
    const list = getPosts("tr");
    expect(postNeighbours("tr", list[0].slug).newer).toBeUndefined();
    expect(postNeighbours("tr", list[0].slug).older?.slug).toBe(list[1].slug);
    expect(postNeighbours("tr", list.at(-1)!.slug).older).toBeUndefined();
  });
});
