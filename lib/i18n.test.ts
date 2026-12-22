import { describe, expect, it } from "vitest";
import { switchPath } from "./i18n";

describe("dil eşleştirme", () => {
  it.each([
    ["/", "en", "/en"],
    ["/projeler/univercity", "en", "/en/projects/univercity"],
    ["/hizmetler/guvenlik", "en", "/en/services/security"],
    ["/yazilar/x", "en", "/en/blog/x"],
    ["/ozgecmis", "en", "/en/resume"],
    ["/araclar", "en", "/en/tools"],
    ["/hizmetler", "en", "/en/services"],
    ["/en/services", "tr", "/hizmetler"],
    ["/en/resume", "tr", "/ozgecmis"],
    ["/en/about", "tr", "/hakkimda"],
    ["/bilinmeyen", "en", "/en"],
  ] as const)("%s → %s", (from, to, expected) => {
    expect(switchPath(from, to)).toBe(expected);
  });
});
