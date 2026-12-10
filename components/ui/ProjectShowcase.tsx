import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/lib/types";

/** Öne çıkan proje: geniş satır. `flip` ile görsel sağa geçer. */
export function ProjectShowcase({ project, flip }: { project: Project; flip?: boolean }) {
  const href = `/projeler/${project.slug}`;

  return (
    <article className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`glow-card relative rounded-2xl border border-line bg-surface/60 p-3 sm:p-4 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <ProjectVisual project={project} />
      </Link>
      <div className="lg:col-span-5">
        <p className="font-mono text-xs text-accent">{project.tags.join(" · ")}</p>
        <h3 className="mt-3 text-3xl font-medium tracking-tight">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-fg/90">{project.summary}</p>
        {project.problem && (
          <p className="mt-5 border-l-2 border-accent/50 pl-4 leading-relaxed text-muted">{project.problem}</p>
        )}
        <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Teknolojiler">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="group mt-7 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-accent"
        >
          {project.title} detayları
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
