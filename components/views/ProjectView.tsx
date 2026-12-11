import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { paths, type Locale } from "@/lib/i18n";
import { projectGraph } from "@/lib/jsonld";
import type { Project } from "@/lib/types";
import { label, ui } from "@/lib/ui";

function formatMonth(locale: Locale, value: string) {
  const [year, month] = value.split("-");
  return `${ui[locale].months[Number(month) - 1] ?? ""} ${year}`.trim();
}

export function ProjectView({ locale, project, children }: { locale: Locale; project: Project; children: React.ReactNode }) {
  const t = ui[locale].projects;

  const facts = [
    [t.role, project.role],
    [t.date, project.start && `${formatMonth(locale, project.start)} – ${project.end ? formatMonth(locale, project.end) : t.ongoing}`],
    [t.type, project.type && label(locale, project.type)],
    [t.status, project.status && label(locale, project.status)],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  const links = [
    { href: project.liveUrl, label: t.live },
    { href: project.repoUrl, label: t.code },
  ].filter((link) => link.href);

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={projectGraph(locale, project)} />
      <Link href={paths[locale].projects} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> {t.all}
      </Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {project.tags.map((tag) => label(locale, tag)).join(" · ")}
      </p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>

      {facts.length > 0 && (
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt className="font-mono text-[11px] text-muted">{name}</dt>
              <dd className="mt-1 text-sm first-letter:uppercase">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-10">
        <ProjectVisual locale={locale} project={project} priority />
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.technologies}>
        {project.stack.map((item) => (
          <li key={item} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
            {item}
          </li>
        ))}
      </ul>

      <article>{children}</article>

      {links.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
            >
              {link.label} <ArrowUpRight className="size-4" />
            </a>
          ))}
        </div>
      )}

      <div className="mt-16 border-t border-line pt-8">
        <p className="text-muted">{t.cta}</p>
        <Link
          href={paths[locale].section("iletisim")}
          className="mt-4 inline-block rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
        >
          {ui[locale].hero.contact}
        </Link>
      </div>
    </main>
  );
}
