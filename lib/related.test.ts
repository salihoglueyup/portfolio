import { describe, expect, it } from "vitest";
import { servicesByLocale } from "./data/services";
import { getProjects } from "./projects";
import { profiles } from "./data/profile";
import { neighbours, postsForProject, postsForService, projectsForSkill, servicesForProject } from "./related";

describe("iç bağlantılar", () => {
  it("her etiketin bir hizmeti vardır, her projenin en az bir hizmeti olur", () => {
    for (const project of getProjects("tr")) expect(servicesForProject("tr", project).length).toBeGreaterThan(0);
  });

  it("CyberGuard yazısı projesine ve güvenlik hizmetine bağlanır", () => {
    expect(postsForProject("tr", "cyberguard-ai").map((p) => p.slug)).toContain("cyberguard-olcum-hatasi");
    const security = servicesByLocale.en.find((s) => s.tag === "Güvenlik")!;
    expect(postsForService("en", security).map((p) => p.slug)).toContain("cyberguard-olcum-hatasi");
  });

  it("hizmet sayfasında konuyla ilgisiz yazı çıkmaz", () => {
    for (const locale of ["tr", "en"] as const)
      for (const service of servicesByLocale[locale]) {
        const posts = postsForService(locale, service);
        expect(posts.length, service.id).toBeGreaterThan(0);
        expect(new Set(posts.map((p) => p.slug)).size, service.id).toBe(posts.length);
        expect(posts[0].tags, service.id).toContain(service.tag);
      }
    const security = servicesByLocale.tr.find((s) => s.tag === "Güvenlik")!;
    expect(postsForService("tr", security).map((p) => p.slug).sort()).toEqual(["cyberguard-olcum-hatasi", "web-guvenligi-temelleri"]);
  });

  it("önceki ve sonraki proje uçlarda başa sarar", () => {
    const list = getProjects("tr");
    expect(neighbours("tr", list[0].slug).prev.slug).toBe(list.at(-1)!.slug);
    expect(neighbours("tr", list.at(-1)!.slug).next.slug).toBe(list[0].slug);
  });
});

describe("becerinin kullanıldığı projeler", () => {
  const slugs = (skill: string) => projectsForSkill("tr", skill).map((p) => p.slug);

  it("adı farklı yazılan araçlar da eşleşir", () => {
    expect(slugs("Node.js")).toEqual(slugs("Express"));
    expect(slugs("Python")).toEqual(expect.arrayContaining(slugs("FastAPI")));
    expect(slugs("PostgreSQL")).toEqual(["ecozyon-tech"]);
  });

  it("UniverCity RAG'ın yanında LangChain değil Haystack yazar", () => {
    const rag = projectsForSkill("en", "LangChain / RAG");
    expect(rag.find((p) => p.slug === "univercity")?.via).toBe("Haystack");
    expect(rag.filter((p) => p.slug !== "univercity").every((p) => p.via === undefined)).toBe(true);
  });

  it("projesi olmayan araçlar yalnızca bilinenlerdir", () => {
    const none = profiles.tr.skillGroups.flatMap((g) => g.items).filter((skill) => !slugs(skill).length);
    // SQL ve Power BI stajlarda kullanıldı (lib/data/resume.ts)
    expect(none).toEqual(["SQL", "Power BI", "Linux", "Git"]);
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
