import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { paths } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: languageAlternates("tr", { tr: paths.tr.home, en: paths.en.home }),
};

export default function Page() {
  return <HomeView locale="tr" />;
}
