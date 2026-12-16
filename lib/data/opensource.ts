import type { Locale } from "../i18n";

// "Açık kaynak" bölümünde gösterilmesine izin verilen depolar.
// Proje sayfasında repoUrl'i olan depolar kendiliğinden eklenir; buraya yalnızca projesi olmayanlar yazılır.
// Herkese açık olsa bile listede olmayan depo sitede görünmez.
export const extraRepos: Record<string, Record<Locale, string>> = {
  portfolio: {
    tr: "Bu sitenin kodu: Next.js, React, TypeScript, Tailwind CSS ve MDX.",
    en: "The code of this site: Next.js, React, TypeScript, Tailwind CSS and MDX.",
  },
};
