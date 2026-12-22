import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/views/ProjectView";
import { enProjectSlug, projectIdFromEn } from "@/lib/data/adresler";
import { paths } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

// Sayfalar build sırasında üretiliyor; URL okuması için ara yükleme ekranı gerekmiyor.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

// Adres İngilizce addır; içerik dosyası ve kimlik Türkçe addır (lib/data/adresler.ts).
const findProject = (slug: string) => getProjects("en").find((project) => project.slug === projectIdFromEn(slug));

export function generateStaticParams() {
  return getProjects("en").map(({ slug }) => ({ slug: enProjectSlug(slug) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    locale: "en",
    title: project.title,
    description: project.summary,
    urls: { tr: paths.tr.project(project.slug), en: paths.en.project(project.slug) },
    ownImage: true,
  });
}

export default async function Page({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projects/${project.slug}.mdx`);

  return (
    <ProjectView locale="en" project={project}>
      <Content />
    </ProjectView>
  );
}
