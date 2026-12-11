import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/views/ProjectView";
import { paths } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

// Sayfalar build sırasında üretiliyor; URL okuması için ara yükleme ekranı gerekmiyor.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findProject = (slug: string) => getProjects("tr").find((project) => project.slug === slug);

export function generateStaticParams() {
  return getProjects("tr").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    locale: "tr",
    title: project.title,
    description: project.summary,
    urls: { tr: paths.tr.project(project.slug), en: paths.en.project(project.slug) },
    ownImage: true,
  });
}

export default async function Page({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projeler/${project.slug}.mdx`);

  return (
    <ProjectView locale="tr" project={project}>
      <Content />
    </ProjectView>
  );
}
