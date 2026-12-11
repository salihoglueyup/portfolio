import { projectImage, size } from "@/components/views/projectImage";
import { getProjects } from "@/lib/projects";

export { size };
export const alt = "Proje tanıtım görseli";
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects("tr").map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return projectImage("tr", (await params).slug);
}
