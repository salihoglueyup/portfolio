import { Bolum } from "@/components/ui/Bolum";
import { ProjeKarti } from "@/components/ui/ProjeKarti";
import { ProjeSatirlari } from "@/components/ui/ProjeSatirlari";
import type { Locale } from "@/lib/i18n";
import { getProjects, projectLine } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Ana sayfa: ilk üç proje çizimiyle (ilki tam genişlikte), kalanlar kısa satırlarla. Sırayı projelerin `order` alanı belirler. */
export function Projects({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);

  return (
    <Bolum id="projeler" title={ui[locale].projects.pageTitle} count={projects.length}>
      <div className="satir">
        <ul className="izgara md:grid-cols-2">
          {projects.slice(0, 3).map((project, i) => (
            <ProjeKarti key={project.slug} locale={locale} project={project} genis={i === 0} />
          ))}
        </ul>
      </div>
      <ProjeSatirlari locale={locale} projects={projects.slice(3).map((project) => projectLine(locale, project))} />
    </Bolum>
  );
}
