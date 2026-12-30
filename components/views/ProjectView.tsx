import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { RepoUpdated } from "@/components/sections/OpenSource";
import { BackToTop } from "@/components/ui/BackToTop";
import { Bilgi } from "@/components/ui/Bilgi";
import { Etiketler } from "@/components/ui/Etiketler";
import { GithubIcon } from "@/components/ui/Icons";
import { Sayfa } from "@/components/ui/Sayfa";
import { drawings } from "@/components/ui/drawings";
import { JsonLd } from "@/components/ui/JsonLd";
import { Metin } from "@/components/ui/Metin";
import { Pafta } from "@/components/ui/Pafta";
import { PageHead } from "@/components/ui/PageHead";
import { PrevNext } from "@/components/ui/PrevNext";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { projectIcon } from "@/components/ui/Simge";
import { SayfaIzi } from "@/components/ui/SayfaIzi";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { projectGraph } from "@/lib/jsonld";
import { projectKind } from "@/lib/projects";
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
    [t.area, projectKind(locale, project)],
    [t.role, project.role],
    [t.date, project.start && `${formatMonth(locale, project.start)} – ${project.end ? formatMonth(locale, project.end) : t.ongoing}`],
    // Eğitim projesi olduğu ilk satırda ("Alan") yazıyor
    [t.type, project.type !== "eğitim" && project.type && label(locale, project.type)],
    // Canlı bağlantısı varsa durum düğmeden belli
    [t.status, project.liveUrl ? undefined : project.status && label(locale, project.status)],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  const links = [
    { href: project.liveUrl, label: t.live, icon: <ArrowUpRight className="size-4" />, className: "dugme-dolu" },
    { href: project.repoUrl, label: t.code, icon: <GithubIcon className="size-4" />, className: "" },
  ].filter((link) => link.href);

  return (
    <Sayfa>
      <SayfaIzi />
      <JsonLd data={projectGraph(locale, project, services)} />
      <PageHead
        locale={locale}
        crumbs={[
          [t.pageTitle, paths[locale].projects],
          [project.title, paths[locale].project(project.slug)],
        ]}
        icon={projectIcon(project.slug)}
        gecis={`proje-${project.slug}`}
        title={project.title}
        lead={project.summary}
      >
        {links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2.5">
            {links.map(({ href, label: name, icon, className }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={`dugme ${className}`}>
                {icon} {name}
              </a>
            ))}
          </div>
        )}
      </PageHead>

      {/* Problem ve yapılanlar hemen aşağıdaki metinde; burada yalnızca orada olmayan bilgiler var. */}
      <section aria-labelledby="kisaca" className="satir">
        <h2 id="kisaca" className="sr-only">
          {t.glance}
        </h2>
        <dl className="ic grid gap-y-2.5 py-4">
          {facts.map(([name, value]) => (
            <Bilgi key={name} name={name}>
              <span className="first-letter:uppercase">{value}</span>
            </Bilgi>
          ))}
          <RepoUpdated locale={locale} repoUrl={project.repoUrl} />
          <Bilgi name={t.technologies}>
            <Etiketler items={project.stack} />
          </Bilgi>
        </dl>
      </section>

      <Metin
        tocTitle={t.toc}
        contentsTitle={ui[locale].blog.contents}
        toc={project.toc}
        before={
          project.cover ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={1600}
              height={900}
              sizes="(min-width: 50rem) 46rem, 92vw"
              className="mb-8 aspect-video w-full border border-line object-cover object-top"
            />
          ) : (
            // Kapaklı projede çizim metnin içinde, "Nasıl çalışıyor" bölümünde durur
            drawings[project.slug] && <Pafta proje={project.slug} locale={locale} className="mb-8" />
          )
        }
        after={
          project.updated && (
            <p className="bilgi mt-8">
              {t.updated}: <time dateTime={project.updated}>{postDate(locale, project.updated)}</time>
            </p>
          )
        }
      >
        {children}
      </Metin>

      <RelatedLinks id="ilgili-hizmetler" title={t.services} links={services.map((s) => ({ href: paths[locale].service(s.slug), text: s.title }))} />
      <RelatedLinks id="ilgili-yazilar" title={t.posts} bant={false} links={posts.map((post) => ({ href: paths[locale].post(post.slug), text: post.title }))} />
      <PrevNext
        label={t.all}
        bant={false}
        prev={{ href: paths[locale].project(prev.slug), title: prev.title, label: t.prev }}
        next={{ href: paths[locale].project(next.slug), title: next.title, label: t.next }}
      />
      <ClosingContact locale={locale} text={t.cta} service={serviceForTags(locale, project.tags)} ileri />
      <BackToTop label={ui[locale].blog.top} />
    </Sayfa>
  );
}
