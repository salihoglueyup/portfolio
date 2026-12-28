import { ToolsView } from "@/components/views/ToolsView";
import { TOOLS_SEARCH } from "@/lib/data/seo";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "tr",
  ...TOOLS_SEARCH.tr,
  ownImage: true,
  urls: { tr: paths.tr.tools, en: paths.en.tools },
});

export default function Page() {
  return <ToolsView locale="tr" />;
}
