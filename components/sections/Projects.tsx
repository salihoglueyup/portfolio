import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

export function Projects({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="projeler" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.label} title={t.title} />
      <div className="space-y-20">
        {featured.map((project, i) => (
          <ProjectShowcase key={project.slug} locale={locale} project={project} flip={i % 2 === 1} />
        ))}
      </div>
      <div className="mt-16 text-center">
        <Link
          href={paths[locale].projects}
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm hover:border-accent"
        >
          {t.all} ({projects.length}) <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
