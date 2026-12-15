import { describe, expect, it } from "vitest";
import { headings } from "./headings";
import { getPosts, PINNED_POST } from "./posts";
import { getProjects } from "./projects";

describe("yazılar", () => {
  it("her Türkçe yazının İngilizce karşılığı vardır", () => {
    const shape = (locale: "tr" | "en") => getPosts(locale).map(({ slug, date, project }) => ({ slug, date, project }));
    expect(shape("en")).toEqual(shape("tr"));
  });

  it("içindekiler kod bloklarını atlar, kimlikleri Türkçe karakterle üretir", () => {
    const md = "## Veri nasıl hazırlanıyordu\n\n```py\n## yorum\n```\n## Şu an durum\n### alt";
    expect(headings(md)).toEqual([
      { id: "veri-nasıl-hazırlanıyordu", title: "Veri nasıl hazırlanıyordu" },
      { id: "şu-an-durum", title: "Şu an durum" },
    ]);
  });

  it("sabit yazı iki dilde de vardır", () => {
    for (const locale of ["tr", "en"] as const) expect(getPosts(locale).map((p) => p.slug)).toContain(PINNED_POST);
  });

  it("ilgili proje alanı var olan bir projeyi gösterir", () => {
    const slugs = getProjects().map((p) => p.slug);
    for (const post of getPosts()) if (post.project) expect(slugs).toContain(post.project);
  });
});
