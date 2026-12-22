import { enProjectSlug, projectIdFromEn } from "@/lib/data/adresler";
import { projectImage, size } from "@/components/views/projectImage";
import { getProjects } from "@/lib/projects";

export { size };
export const alt = "Project preview";
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects("en").map(({ slug }) => ({ slug: enProjectSlug(slug) }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return projectImage("en", projectIdFromEn((await params).slug));
}
