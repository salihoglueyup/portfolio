import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/views/ServiceView";
import { servicesByLocale } from "@/lib/data/services";
import { SERVICE_SLUGS, paths } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findService = (slug: string) => servicesByLocale.tr.find((service) => service.slug === slug);

export function generateStaticParams() {
  return servicesByLocale.tr.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  const slugs = SERVICE_SLUGS[service.id];
  return pageMetadata({
    locale: "tr",
    title: service.title,
    description: service.description,
    urls: { tr: paths.tr.service(slugs.tr), en: paths.en.service(slugs.en) },
  });
}

export default async function Page({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return <ServiceView locale="tr" service={service} />;
}
