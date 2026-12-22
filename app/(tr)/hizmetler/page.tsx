import { ServicesView } from "@/components/views/ServicesView";
import { profiles } from "@/lib/data/profile";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  locale: "tr",
  title: ui.tr.servicesPage.title,
  description: `${profiles.tr.name}: ${ui.tr.servicesPage.description}`,
  ownImage: true,
  urls: { tr: paths.tr.services, en: paths.en.services },
});

export default function Page() {
  return <ServicesView locale="tr" />;
}
