import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Akis } from "@/components/ui/Akis";
import { Bolum } from "@/components/ui/Bolum";
import { Etiketler } from "@/components/ui/Etiketler";
import { Merkez } from "@/components/ui/Merkez";
import { projectIcon } from "@/components/ui/Simge";
import { flows, hubs } from "@/lib/data/flows";
import { FEATURED_POST } from "@/lib/data/oneCikan";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { getProjects, projectNote } from "@/lib/projects";
import { ui } from "@/lib/ui";

const link = "inline-flex items-center gap-1.5 py-1.5 font-[550] underline decoration-1 underline-offset-4 hover:text-accent";

/** Bütün projeler açılır satır hâlinde: şeması, araçları ve kendi sayfasının bağlantısı içinde. */
export function Projects({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);
  const featured = getPosts(locale).find((post) => post.slug === FEATURED_POST);

  return (
    <Bolum id="projeler" title={t.pageTitle} count={projects.length}>
      {projects.map((project, i) => (
        <AcilirSatir key={project.slug} icon={projectIcon(project.slug)} title={project.title} note={projectNote(locale, project)} lead={project.summary} open={i === 0}>
          {hubs[project.slug] && (
            <>
              <Merkez proje={project.slug} locale={locale} yalin />
              <ul className="mt-5 list-[square] space-y-1.5 pl-5 marker:text-field">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {flows[project.slug] && <Akis proje={project.slug} locale={locale} yalin />}
          {project.note && <p className="mt-5 border-l-2 border-edge pl-3.5 text-[0.9375rem] text-muted">{project.note}</p>}
          {featured?.project === project.slug && (
            <p className="mt-3">
              {ui[locale].blog.readPost}:{" "}
              <Link href={paths[locale].post(featured.slug)} className="text-accent underline underline-offset-4 hover:text-fg">
                {featured.title}
              </Link>
            </p>
          )}
          <Etiketler items={project.stack} className="mt-5" />
          <p className="mt-3 flex flex-wrap gap-x-6">
            <Link href={paths[locale].project(project.slug)} className={link}>
              {t.inspect}
              <span className="sr-only">({project.title})</span> <ArrowRight className="size-4" />
            </Link>
            {[
              { href: project.liveUrl, text: t.live },
              { href: project.repoUrl, text: t.code },
            ].map(
              ({ href, text }) =>
                href && (
                  <a key={text} href={href} target="_blank" rel="noopener noreferrer" className={link}>
                    {text}
                    <span className="sr-only">({project.title})</span> <ArrowUpRight className="size-4" />
                  </a>
                ),
            )}
          </p>
        </AcilirSatir>
      ))}
    </Bolum>
  );
}
