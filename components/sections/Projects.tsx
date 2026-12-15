import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectRow } from "@/components/ui/ProjectRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Öne çıkan projeler. Çizimleri girişte zaten göründüğü için burada yalnızca yazı var. */
export function Projects({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);

  return (
    <section id="projeler" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.label} title={t.title} />
      <div className="divide-y divide-line border-y border-line">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <ProjectRow key={project.slug} locale={locale} project={project} />
          ))}
      </div>
      <Link
        href={paths[locale].projects}
        className="mt-10 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm hover:border-accent"
      >
        {t.all} ({projects.length}) <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
