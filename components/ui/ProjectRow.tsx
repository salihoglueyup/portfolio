import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts, PINNED_POST } from "@/lib/posts";
import type { Project } from "@/lib/types";
import { label, ui } from "@/lib/ui";

const link = "inline-flex items-center gap-2 py-1 text-sm text-muted hover:text-accent";

/**
 * Ana sayfadaki proje satırı: solda ad ve sistem çizimi, sağda sorun, yapılan iş ve kanıt bağlantıları.
 * Çizim proje sayfasındaki çizime dönüşerek açılır (ViewTransition). Telefonda sayfayı uzatmasın diye yok.
 */
export function ProjectRow({ locale, project }: { locale: Locale; project: Project }) {
  const t = ui[locale].projects;
  const p = paths[locale];
  const post = getPosts(locale).find((x) => x.slug === PINNED_POST && x.project === project.slug);

  return (
    <article className="grid gap-5 py-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className="font-mono text-xs text-accent">{project.tags.map((tag) => label(locale, tag)).join(" · ")}</p>
        <h3 className="mt-2 text-3xl font-medium tracking-tight">
          <Link href={p.project(project.slug)} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-fg/90">{project.summary}</p>
        <p className="mt-3 text-sm text-muted">
          <span className="sr-only">{t.technologies}: </span>
          {project.stack.join(", ")}
        </p>
        {/* Aynı bağlantı başlıkta var; çizim yalnızca görsel, klavye ve ekran okuyucu atlar. */}
        <Link href={p.project(project.slug)} tabIndex={-1} aria-hidden="true" className="mt-6 hidden max-w-md sm:block lg:max-w-sm">
          <ViewTransition name={`proje-${project.slug}`} share="morph" default="none">
            <ProjectVisual locale={locale} project={project} />
          </ViewTransition>
        </Link>
      </div>
      <div className="lg:col-span-7">
        <dl className="space-y-4 leading-relaxed">
          {project.problem && (
            <div>
              <dt className="text-sm text-accent">{t.problem}</dt>
              <dd className="mt-1 text-muted">{project.problem}</dd>
            </div>
          )}
          {project.highlights.length > 0 && (
            <div>
              <dt className="text-sm text-accent">{t.did}</dt>
              <dd className="mt-1 text-muted">{project.highlights.slice(0, 2).join(" ")}</dd>
            </div>
          )}
        </dl>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
          <Link href={p.project(project.slug)} className="group inline-flex items-center gap-2 py-1 text-sm text-accent hover:text-fg">
            {project.title} {t.details}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={link}>
              <ArrowUpRight className="size-4" /> {t.live}
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={link}>
              <GithubIcon className="size-4" /> {t.code}
            </a>
          )}
          {post && (
            <Link href={p.post(post.slug)} className={link}>
              <FileText className="size-4" /> {post.title}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
