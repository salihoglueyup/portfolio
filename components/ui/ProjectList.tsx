"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Locale } from "@/lib/i18n";
import { PROJECT_TAGS, type Project } from "@/lib/types";
import { label, ui } from "@/lib/ui";

export function ProjectList({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const t = ui[locale].projects;
  const [active, setActive] = useState<string>("");
  const filters = ["", ...PROJECT_TAGS.filter((tag) => projects.some((p) => p.tags.includes(tag)))];
  const shown = active === "" ? projects : projects.filter((p) => (p.tags as string[]).includes(active));

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.filter}>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className="rounded-full border border-line px-4 py-2 text-sm text-muted hover:border-accent aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {filter ? label(locale, filter) : t.everything}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {t.shown}
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard key={project.slug} locale={locale} project={project} />
        ))}
      </div>
    </>
  );
}
