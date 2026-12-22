import { describe, expect, it } from "vitest";
import { switchPath } from "./i18n";

describe("dil eşleştirme", () => {
  it.each([
    ["/", "en", "/en"],
    ["/projeler/univercity", "en", "/en/projects/univercity"],
    ["/hizmetler/guvenlik", "en", "/en/services/security"],
    ["/yazilar/x", "en", "/en/blog"],
    ["/en/blog/x", "tr", "/yazilar"],
    ["/en/projects/x", "tr", "/projeler"],
    ["/en/services/x", "tr", "/hizmetler"],
    ["/yazilar/rag-belge-asistani", "en", "/en/blog/rag-document-assistant"],
    ["/en/blog/rag-document-assistant", "tr", "/yazilar/rag-belge-asistani"],
    ["/projeler/universite-bilgi-sistemi", "en", "/en/projects/university-information-system"],
    ["/en/projects/university-information-system", "tr", "/projeler/universite-bilgi-sistemi"],
    ["/en/projects/univercity", "tr", "/projeler/univercity"],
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
