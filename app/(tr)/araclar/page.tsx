import { ToolsView } from "@/components/views/ToolsView";
import { profiles } from "@/lib/data/profile";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  locale: "tr",
  title: ui.tr.tools.title,
  description: `${profiles.tr.name}: ${ui.tr.tools.description}`,
  ownImage: true,
  urls: { tr: paths.tr.tools, en: paths.en.tools },
});

export default function Page() {
  return <ToolsView locale="tr" />;
}
