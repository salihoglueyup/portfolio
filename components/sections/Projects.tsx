import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Akis } from "@/components/ui/Akis";
import { Bolum } from "@/components/ui/Bolum";
import { Etiketler } from "@/components/ui/Etiketler";
import { Merkez } from "@/components/ui/Merkez";
import { projectIcon } from "@/components/ui/Simge";
import { flows, hubs } from "@/lib/data/flows";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects, projectKind } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Bütün projeler açılır satır hâlinde: şeması, araçları ve kendi sayfasının bağlantısı içinde. */
export function Projects({ locale }: { locale: Locale }) {
  const t = ui[locale].projects;
  const projects = getProjects(locale);

  return (
    <Bolum id="projeler" title={t.pageTitle} count={projects.length}>
      {projects.map((project, i) => (
        <AcilirSatir key={project.slug} icon={projectIcon(project.slug)} title={project.title} note={projectKind(locale, project)} lead={project.summary} open={i === 0}>
          {hubs[project.slug] && (
            <>
              <Merkez proje={project.slug} locale={locale} />
              <ul className="mt-5 list-[square] space-y-1.5 pl-5 marker:text-field">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {flows[project.slug] && <Akis proje={project.slug} locale={locale} />}
          {project.note && <p className="mt-5 border-l-2 border-edge pl-3.5 text-[0.9375rem] text-muted">{project.note}</p>}
          <Etiketler items={project.stack} className="mt-5" />
          <Link
            href={paths[locale].project(project.slug)}
            className="mt-3 inline-flex items-center gap-1.5 py-1.5 font-[550] underline decoration-1 underline-offset-4 hover:text-accent"
          >
            {t.inspect}
            <span className="sr-only">({project.title})</span> <ArrowRight className="size-4" />
          </Link>
        </AcilirSatir>
      ))}
    </Bolum>
  );
}
