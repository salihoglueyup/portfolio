import { ProjectsView } from "@/components/views/ProjectsView";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  locale: "tr",
  title: ui.tr.projects.pageTitle,
  description: ui.tr.projects.pageDescription,
  ownImage: true,
  urls: { tr: paths.tr.projects, en: paths.en.projects },
});

export default function Page() {
  return <ProjectsView locale="tr" />;
}
