import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { RepoUpdated } from "@/components/sections/OpenSource";
import { BackToTop } from "@/components/ui/BackToTop";
import { GithubIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lantern, PageHead } from "@/components/ui/PageHead";
import { PrevNext } from "@/components/ui/PrevNext";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Toc } from "@/components/ui/Toc";
import { postDate } from "@/components/views/postDate";
import { fener } from "@/lib/data/fenerler";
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
    { href: project.liveUrl, label: t.live, icon: <ArrowUpRight className="size-4" />, className: "bg-accent text-bg hover:bg-fg" },
    { href: project.repoUrl, label: t.code, icon: <GithubIcon className="size-4" />, className: "border border-field hover:border-accent hover:text-accent" },
  ].filter((link) => link.href);

  return (
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={projectGraph(locale, project, services)} />
      <PageHead
        locale={locale}
        crumbs={[
          [t.pageTitle, paths[locale].projects],
          [project.title, paths[locale].project(project.slug)],
        ]}
        kicker={project.tags.map((tag) => label(locale, tag)).join(" · ")}
        title={project.title}
        lead={project.summary}
        picture={<Lantern src={fener(project.slug)} transition={`proje-${project.slug}`} />}
      >
        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map(({ href, label: name, icon, className }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ${className}`}
              >
                {icon} {name}
              </a>
            ))}
          </div>
        )}
      </PageHead>

      {/* Problem ve yapılanlar hemen aşağıdaki metinde; burada yalnızca orada olmayan bilgiler var. */}
      <section aria-labelledby="kisaca" className="mt-12 border-y border-line py-6">
        <h2 id="kisaca" className="sr-only">
          {t.glance}
        </h2>
        <dl className="flex flex-wrap gap-x-14 gap-y-5">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt className="text-sm text-muted">{name}</dt>
              <dd className="mt-1 first-letter:uppercase">{value}</dd>
            </div>
          ))}
          <RepoUpdated locale={locale} repoUrl={project.repoUrl} />
          <div>
            <dt className="text-sm text-muted">{t.technologies}</dt>
            <dd className="mt-1">{project.stack.join(", ")}</dd>
          </div>
        </dl>
      </section>

      <div className="mt-14 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-16">
        <aside>
          <Toc title={t.toc} items={project.toc} />
        </aside>
        <div className="min-w-0">
          {project.cover && (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={1600}
              height={900}
              sizes="(min-width: 64rem) 56rem, 90vw"
              className="mb-14 mt-0 aspect-video w-full max-w-4xl rounded-xl object-cover object-top"
            />
          )}
          <article className="yazi">{children}</article>
          {project.updated && (
            <p className="mt-10 text-sm text-muted">
              {t.updated}: <time dateTime={project.updated}>{postDate(locale, project.updated)}</time>
            </p>
          )}
        </div>
      </div>

      {(services.length > 0 || posts.length > 0) && (
        <div className="mt-16 grid gap-x-16 gap-y-10 border-t border-line pt-10 sm:grid-cols-2">
          <RelatedLinks title={t.services} links={services.map((s) => ({ href: paths[locale].service(s.slug), text: s.title }))} />
          <RelatedLinks title={t.posts} links={posts.map((post) => ({ href: paths[locale].post(post.slug), text: post.title }))} />
        </div>
      )}
      <PrevNext
        label={t.all}
        prev={{ href: paths[locale].project(prev.slug), title: prev.title, label: t.prev }}
        next={{ href: paths[locale].project(next.slug), title: next.title, label: t.next }}
      />
      <ClosingContact locale={locale} text={t.cta} service={serviceForTags(locale, project.tags)} />
      <BackToTop label={ui[locale].blog.top} />
    </main>
  );
}
