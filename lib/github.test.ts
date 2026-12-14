import { describe, expect, it } from "vitest";
import { allowedNames, parseRepos } from "./github";

const repo = (name: string, extra: object = {}) => ({
  name,
  html_url: `https://github.com/salihoglueyup/${name}`,
  description: null,
  language: "Python",
  stargazers_count: 2,
  pushed_at: "2026-11-02T10:00:00Z",
  fork: false,
  private: false,
  archived: false,
  ...extra,
});

describe("açık kaynak depoları", () => {
  it("izin listesi proje depolarını ve portfolyoyu içerir", () => {
    const allowed = allowedNames();
    expect(allowed.has("cyberguard_ai")).toBe(true);
    expect(allowed.has("portfolio")).toBe(true);
    expect(allowed.has("carbontrace")).toBe(false);
  });

  it("izinsiz, çatal ve gizli depoları süzer; tarihe göre sıralar", () => {
    const allowed = new Set(["a", "b", "c"]);
    const list = parseRepos(
      [repo("A"), repo("B", { pushed_at: "2026-12-01T00:00:00Z" }), repo("C", { fork: true }), repo("gizli"), repo("a2", { private: true })],
      allowed,
    );
    expect(list.map((r) => r.name)).toEqual(["B", "A"]);
    expect(list[0].pushedAt).toBe("2026-12-01");
    expect(list[1].description).toBe("");
  });

  it("beklenmeyen yanıtta boş liste döner", () => {
    expect(parseRepos({ message: "API rate limit exceeded" }, new Set(["a"]))).toEqual([]);
  });
});
