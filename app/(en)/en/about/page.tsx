import { AboutView } from "@/components/views/AboutView";
import { profiles } from "@/lib/data/profile";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  locale: "en",
  title: ui.en.about.title,
  description: `${profiles.en.name}: ${ui.en.about.description}`,
  ownImage: true,
  urls: { tr: paths.tr.about, en: paths.en.about },
});

export default function Page() {
  return <AboutView locale="en" />;
}
