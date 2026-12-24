import Link from "next/link";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Kim olduğumu söyleyen, her biri kaynağına bağlı kısa bilgiler ("Hakkımda" bölümünün içinde). */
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
    <nav aria-label={t.label} className="mt-7">
      <ul className="space-y-1">
        {facts.map((fact) => (
          <li key={fact.href}>
            <Link href={fact.href} className="inline-block py-1 underline decoration-fg/40 underline-offset-4 hover:text-accent hover:decoration-accent">
              {fact.text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
