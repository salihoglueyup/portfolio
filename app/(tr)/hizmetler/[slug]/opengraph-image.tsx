import { serviceImage, size } from "@/components/views/projectImage";
import { servicesByLocale } from "@/lib/data/services";

export { size };
export const alt = "Hizmetler | Eyüp Zeki Salihoğlu";
export const contentType = "image/png";

export function generateStaticParams() {
  return servicesByLocale.tr.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return serviceImage("tr", (await params).slug);
}
