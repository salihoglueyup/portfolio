import { ProjectsView } from "@/components/views/ProjectsView";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  locale: "en",
  title: ui.en.projects.pageTitle,
  description: ui.en.projects.pageDescription,
  ownImage: true,
  urls: { tr: paths.tr.projects, en: paths.en.projects },
});

export default function Page() {
  return <ProjectsView locale="en" />;
}
