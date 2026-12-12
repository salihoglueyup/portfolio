import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { paths, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { label } from "@/lib/ui";

export function ProjectCard({ locale, project }: { locale: Locale; project: Project }) {
  return (
    <Link
      href={paths[locale].project(project.slug)}
      className="glow-card group flex flex-col rounded-2xl border border-line bg-surface/60 p-4"
    >
      {/* Proje sayfasındaki görsele dönüşür (ProjectView ile aynı ad) */}
      <ViewTransition name={`proje-${project.slug}`} share="morph" default="none">
        <ProjectVisual locale={locale} project={project} />
      </ViewTransition>
      <div className="flex flex-1 flex-col px-2 pb-2">
        <span className="mt-5 flex items-center justify-between font-mono text-xs text-accent">
          {project.tags.map((tag) => label(locale, tag)).join(" · ")}
          <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
        </span>
        <h3 className="mt-3 text-2xl font-medium tracking-tight">{project.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
