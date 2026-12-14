import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

export function Projects({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);
  const [lead, ...rest] = projects.filter((project) => project.featured);

  return (
    <section id="projeler" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.label} title={t.title} />
      {/* İlk öne çıkan proje geniş satırda, diğerleri yan yana kartta */}
      {lead && <ProjectShowcase locale={locale} project={lead} />}
      {rest.length > 0 && (
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {rest.map((project) => (
            <div key={project.slug} className="reveal">
              <ProjectCard locale={locale} project={project} />
            </div>
          ))}
        </div>
      )}
      <div className="mt-12 text-center">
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
