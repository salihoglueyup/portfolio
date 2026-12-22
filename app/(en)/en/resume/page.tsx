import { ResumeView } from "@/components/views/ResumeView";
import { profiles } from "@/lib/data/profile";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  locale: "en",
  title: ui.en.resume.title,
  description: `${profiles.en.name}: ${ui.en.resume.description}`,
  ownImage: true,
  urls: { tr: paths.tr.resume, en: paths.en.resume },
});

export default function Page() {
  return <ResumeView locale="en" />;
}
