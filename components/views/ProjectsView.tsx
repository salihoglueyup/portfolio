import { ClosingContact } from "@/components/sections/ClosingContact";
import { OpenSource } from "@/components/sections/OpenSource";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { ProjectList } from "@/components/ui/ProjectList";
import { paths, type Locale } from "@/lib/i18n";
import { projectListGraph } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);

  return (
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={projectListGraph(locale, projects)} />
      <PageHead locale={locale} crumbs={[[t.pageTitle, paths[locale].projects]]} title={t.pageTitle} lead={t.pageLead} />
      <div className="mt-10">
        <ProjectList locale={locale} projects={projects} />
      </div>
      <OpenSource locale={locale} />
      <ClosingContact locale={locale} text={t.ctaAll} />
    </main>
  );
}
