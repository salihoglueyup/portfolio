import { describe, expect, it } from "vitest";
import { getPosts } from "./posts";
import { getProjects } from "./projects";

describe("yazılar", () => {
  it("her Türkçe yazının İngilizce karşılığı vardır", () => {
    const shape = (locale: "tr" | "en") => getPosts(locale).map(({ slug, date, project }) => ({ slug, date, project }));
    expect(shape("en")).toEqual(shape("tr"));
  });

  it("ilgili proje alanı var olan bir projeyi gösterir", () => {
    const slugs = getProjects().map((p) => p.slug);
    for (const post of getPosts()) if (post.project) expect(slugs).toContain(post.project);
  });
});
