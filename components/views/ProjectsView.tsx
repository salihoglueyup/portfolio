import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { OpenSource } from "@/components/sections/OpenSource";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectList } from "@/components/ui/ProjectList";
import { paths, type Locale } from "@/lib/i18n";
import { projectListGraph } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);

  return (
    <main className="section-glow mx-auto max-w-6xl px-5 py-16">
      <JsonLd data={projectListGraph(locale, projects)} />
      <Breadcrumbs locale={locale} items={[[t.pageTitle, paths[locale].projects]]} />
      <h1 className="mt-8 text-4xl font-medium tracking-tight sm:text-5xl">{t.pageTitle}</h1>
      <p className="mb-8 mt-4 max-w-xl text-lg text-muted">{t.pageLead}</p>
      <ProjectList locale={locale} projects={projects} />
      <OpenSource locale={locale} />
      <ClosingContact locale={locale} text={t.ctaAll} />
    </main>
  );
}
