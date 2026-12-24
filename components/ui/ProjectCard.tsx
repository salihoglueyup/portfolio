import { GithubIcon } from "@/components/ui/Icons";
import { LanternCard, type LanternCardProps } from "@/components/ui/LanternCard";
import { fener } from "@/lib/data/fenerler";
import { paths, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Proje kartı: feneri, adı ve özeti. `code` kaynak kodu bağlantısını, `stack` kullanılan araçları ekler. */
export function ProjectCard({
  locale,
  project,
  code,
  stack,
  ...card
}: { locale: Locale; project: Project; code?: boolean; stack?: boolean } & Pick<LanternCardProps, "layout" | "heading" | "first">) {
  return (
    <LanternCard {...card} href={paths[locale].project(project.slug)} src={fener(project.slug)} title={project.title} transition={`proje-${project.slug}`}>
      <p className="mt-2 text-muted">{project.summary}</p>
      {stack && <p className="mt-2 text-sm">{project.stack.join(", ")}</p>}
      {code && project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-2 inline-flex items-center gap-2 py-1 text-sm text-muted hover:text-accent"
        >
          <GithubIcon className="size-4" /> {ui[locale].projects.code}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
    </LanternCard>
  );
}
