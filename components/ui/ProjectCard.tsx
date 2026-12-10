import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projeler/${project.slug}`}
      className="glow-card group flex flex-col rounded-2xl border border-line bg-surface/60 p-4"
    >
      <ProjectVisual project={project} />
      <div className="flex flex-1 flex-col px-2 pb-2">
        <span className="mt-5 flex items-center justify-between font-mono text-xs text-accent">
          {project.tags.join(" · ")}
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
