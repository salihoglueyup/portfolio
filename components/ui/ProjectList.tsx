"use client";

import { useState } from "react";
import { ProjeSatirlari, type Figures, type ProjectLine } from "@/components/ui/ProjeSatirlari";
import { TagFilter } from "@/components/ui/TagFilter";
import type { Locale } from "@/lib/i18n";
import type { ProjectTag } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Bütün projeler, konuya göre süzülebilir */
export function ProjectList({ locale, projects, figures }: { locale: Locale; projects: ProjectLine[]; figures?: Figures }) {
  const t = ui[locale].projects;
  const [active, setActive] = useState<ProjectTag | "">("");
  const shown = active ? projects.filter((p) => p.tags.includes(active)) : projects;

  return (
    <>
      <div className="satir">
        <div className="ic py-3">
          <TagFilter locale={locale} title={t.filter} items={projects} active={active} onChange={setActive} />
          <p className="sr-only" aria-live="polite">
            {shown.length} {t.shown}
          </p>
        </div>
      </div>
      <ProjeSatirlari locale={locale} projects={shown} figures={figures} heading="h2" stack />
    </>
  );
}
