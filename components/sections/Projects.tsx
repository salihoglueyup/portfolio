import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectLantern } from "@/components/ui/ProjectLantern";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Üç projenin feneri, altında diğer işler kısa liste hâlinde. */
export function Projects({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projeler" className="sayfa py-14 md:py-16">
      <SectionHeading title={t.pageTitle} />
      <ul className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-9">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <li key={project.slug}>
              <ProjectLantern locale={locale} project={project} />
            </li>
          ))}
      </ul>
      {others.length > 0 && (
        <>
          <h3 className="mt-16 font-baslik text-2xl">{t.others}</h3>
          <ul className="mt-3 grid gap-x-14 md:grid-cols-2">
            {others.map((project) => (
              <li key={project.slug} className="py-4">
                <h4 className="text-lg font-semibold">
                  <Link href={paths[locale].project(project.slug)} className="underline decoration-1 underline-offset-[0.2em] hover:text-accent">
                    {project.title}
                  </Link>
                </h4>
                <p className="mt-1 text-muted">{project.summary}</p>
              </li>
            ))}
          </ul>
        </>
      )}
      <Link href={paths[locale].projects} className="mt-6 inline-flex items-center gap-2 py-2 font-semibold text-accent hover:text-fg">
        {t.all} ({projects.length}) <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
