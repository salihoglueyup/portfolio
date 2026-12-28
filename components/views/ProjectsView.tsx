import { ClosingContact } from "@/components/sections/ClosingContact";
import { OpenSource } from "@/components/sections/OpenSource";
import { Sayfa } from "@/components/ui/Sayfa";
import { drawings } from "@/components/ui/drawings";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { SistemCizimi } from "@/components/ui/Pafta";
import { ProjectList } from "@/components/ui/ProjectList";
import { paths, type Locale } from "@/lib/i18n";
import { projectListGraph } from "@/lib/jsonld";
import { getProjects, projectLine } from "@/lib/projects";
import { ui } from "@/lib/ui";

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);

  // Burada üretilir: çizim kodu, tarayıcıda çalışan listeyle birlikte inmesin
  const figures = Object.fromEntries(projects.map(({ slug }) => [slug, drawings[slug] && <SistemCizimi key={slug} proje={slug} />]));

  return (
    <Sayfa>
      <JsonLd data={projectListGraph(locale, projects)} />
      <PageHead locale={locale} crumbs={[[t.pageTitle, paths[locale].projects]]} title={t.pageTitle} lead={t.pageLead} />
      <ProjectList locale={locale} projects={projects.map((project) => projectLine(locale, project))} figures={figures} />
      <OpenSource locale={locale} />
      <ClosingContact locale={locale} text={t.ctaAll} />
    </Sayfa>
  );
}
