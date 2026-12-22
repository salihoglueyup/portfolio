import type { Metadata } from "next";
import { BlogView } from "@/components/views/BlogView";
import { paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  title: ui.en.blog.title,
  description: ui.en.blog.lead,
  ownImage: true,
  urls: { tr: paths.tr.blog, en: paths.en.blog },
});

export default function Page() {
  return <BlogView locale="en" />;
}
