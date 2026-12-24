"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TagFilter } from "@/components/ui/TagFilter";
import type { Locale } from "@/lib/i18n";
import type { Project, ProjectTag } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Bütün projeler: önce öne çıkan üçü büyük, sonra diğerleri. Süzülünce hepsi aynı boydadır. */
export function ProjectList({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const t = ui[locale].projects;
  const [active, setActive] = useState<ProjectTag | "">("");
  const shown = active ? projects.filter((p) => p.tags.includes(active)) : [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];

  return (
    <>
      <TagFilter locale={locale} title={t.filter} items={projects} active={active} onChange={setActive} />
      <p className="sr-only" aria-live="polite">
        {shown.length} {t.shown}
      </p>
      <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
        {shown.map((project, i) => {
          const big = active !== "" || project.featured;
          return (
            <li key={project.slug} className={big ? "md:col-span-2 lg:col-span-4" : "md:col-span-3"}>
              <ProjectCard locale={locale} project={project} layout={big ? "tall" : "compact"} heading="h2" first={i === 0} stack />
            </li>
          );
        })}
      </ul>
    </>
  );
}
