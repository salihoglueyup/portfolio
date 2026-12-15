import Link from "next/link";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Girişin altındaki ince satır: kim olduğumu söyleyen, her biri kaynağına bağlı kısa bilgiler. */
export function Facts({ locale }: { locale: Locale }) {
  const t = ui[locale].facts;
  const p = paths[locale];
  const projects = getProjects(locale);
  const facts = [
    { href: `${p.about}#egitim`, text: t.degree },
    { href: `${p.about}#deneyim`, text: t.internships },
    {
      href: p.projects,
      // Sayılar içerikten gelir; elle yazılmaz.
      text: t.projects.replace("{n}", String(projects.length)).replace("{m}", String(projects.filter((x) => x.repoUrl).length)),
    },
    { href: `${p.about}#gonulluluk`, text: t.volunteer },
    { href: p.resume, text: t.resume },
  ];
  return (
    <nav aria-label={t.label} className="border-y border-line bg-surface/50 py-5">
      <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-1 px-5 text-center text-sm lg:justify-between">
        {facts.map((fact) => (
          <li key={fact.href}>
            <Link href={fact.href} className="inline-block py-1.5 text-fg/85 underline decoration-line underline-offset-[6px] hover:text-accent hover:decoration-accent">
              {fact.text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
