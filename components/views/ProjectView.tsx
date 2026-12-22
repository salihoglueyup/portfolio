import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { RepoUpdated } from "@/components/sections/OpenSource";
import { BackToTop } from "@/components/ui/BackToTop";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GithubIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Toc } from "@/components/ui/Toc";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { projectGraph } from "@/lib/jsonld";
import { neighbours, postsForProject, serviceForTags, servicesForProject } from "@/lib/related";
import type { Project } from "@/lib/types";
import { label, ui } from "@/lib/ui";

function formatMonth(locale: Locale, value: string) {
  const [year, month] = value.split("-");
  return `${ui[locale].months[Number(month) - 1] ?? ""} ${year}`.trim();
}

export function ProjectView({ locale, project, children }: { locale: Locale; project: Project; children: React.ReactNode }) {
  const t = ui[locale].projects;
  const services = servicesForProject(locale, project);
  const posts = postsForProject(locale, project.slug);
  const { prev, next } = neighbours(locale, project.slug);

  const facts = [
    [t.role, project.role],
    [t.date, project.start && `${formatMonth(locale, project.start)} – ${project.end ? formatMonth(locale, project.end) : t.ongoing}`],
    [t.type, project.type && label(locale, project.type)],
    // Canlı bağlantısı varsa durum düğmeden belli
    [t.status, project.liveUrl ? undefined : project.status && label(locale, project.status)],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  const links = [
    { href: project.liveUrl, label: t.live, icon: <ArrowUpRight className="size-4" />, className: "bg-fg font-medium text-bg hover:bg-accent" },
    { href: project.repoUrl, label: t.code, icon: <GithubIcon className="size-4" />, className: "border border-line hover:border-accent" },
  ].filter((link) => link.href);

  const onlyStack = facts.length === 0 && !project.repoUrl;

  return (
    <main className="mx-auto max-w-6xl px-5 py-16 lg:grid lg:grid-cols-[minmax(0,48rem)_14rem] lg:justify-between lg:gap-12">
      <JsonLd data={projectGraph(locale, project, services)} />
      <div className="min-w-0">
        <Breadcrumbs
          locale={locale}
          items={[
            [t.pageTitle, paths[locale].projects],
            [project.title, paths[locale].project(project.slug)],
          ]}
        />
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {project.tags.map((tag) => label(locale, tag)).join(" · ")}
        </p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>

        {links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {links.map(({ href, label: name, icon, className }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm ${className}`}
              >
                {icon} {name}
              </a>
            ))}
          </div>
        )}

        <div className="mt-10">
          <ViewTransition name={`proje-${project.slug}`} share="morph" default="none">
            <ProjectVisual locale={locale} project={project} priority tell />
          </ViewTransition>
        </div>

        {/* Problem ve yapılanlar hemen aşağıdaki metinde; burada yalnızca orada olmayan bilgiler var. */}
        <section aria-labelledby="kisaca" className="mt-8 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
          <h2 id="kisaca" className="text-sm font-medium">
            {onlyStack ? t.technologies : t.glance}
          </h2>
          <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-3">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt className="text-xs text-muted">{name}</dt>
                <dd className="mt-1 text-sm first-letter:uppercase">{value}</dd>
              </div>
            ))}
            <RepoUpdated locale={locale} repoUrl={project.repoUrl} />
            <div className="sm:col-span-3">
              <dt className={onlyStack ? "sr-only" : "text-xs text-muted"}>{t.technologies}</dt>
              <dd className={`flex flex-wrap gap-2 ${onlyStack ? "" : "mt-2"}`}>
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <article>{children}</article>

        {project.updated && (
          <p className="mt-10 font-mono text-xs text-muted">
            {t.updated}: <time dateTime={project.updated}>{postDate(locale, project.updated)}</time>
          </p>
        )}

        {(services.length > 0 || posts.length > 0) && (
          <div className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            {services.length > 0 && (
              <section>
                <h2 className="text-sm font-medium">{t.services}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={paths[locale].service(s.slug)} className="text-muted hover:text-accent">
                        {s.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {posts.length > 0 && (
              <section>
                <h2 className="text-sm font-medium">{t.posts}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link href={paths[locale].post(post.slug)} className="text-muted hover:text-accent">
                        {post.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        <nav aria-label={t.all} className="mt-14 grid gap-3 sm:grid-cols-2">
          {[
            { project: prev, label: t.prev, icon: <ArrowLeft className="size-4" />, align: "" },
            { project: next, label: t.next, icon: <ArrowRight className="size-4" />, align: "sm:text-right" },
          ].map(({ project: p, label: name, icon, align }) => (
            <Link
              key={name}
              href={paths[locale].project(p.slug)}
              rel={name === t.next ? "next" : "prev"}
              className={`glow-card rounded-2xl border border-line p-5 ${align}`}
            >
              <span className={`flex items-center gap-2 font-mono text-xs text-muted ${align && "sm:justify-end"}`}>
                {name === t.prev && icon} {name} {name === t.next && icon}
              </span>
              <span className="mt-2 block text-lg font-medium tracking-tight">{p.title}</span>
            </Link>
          ))}
        </nav>

        <ClosingContact locale={locale} text={t.cta} service={serviceForTags(locale, project.tags)} />
      </div>
      <BackToTop label={ui[locale].blog.top} />
      <aside className="pt-[10.5rem]">
        <Toc title={t.toc} items={project.toc} />
      </aside>
    </main>
  );
}
