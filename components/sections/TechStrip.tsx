import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

function Row({ copy }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy}
      className={`flex shrink-0 items-center gap-10 pr-10 ${copy ? "md:hidden" : "md:flex-wrap md:justify-center md:pr-0"}`}
    >
      {profile.featuredSkills.map((skill) => (
        <li key={skill} className="flex items-center gap-3 whitespace-nowrap font-mono text-sm text-fg/80">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {skill}
        </li>
      ))}
    </ul>
  );
}

/** Bölüm ayracı. Dar ekranda yavaşça kayar, geniş ekranda tekrarsız tek sıra durur. */
export function TechStrip({ locale }: { locale: Locale }) {
  return (
    <div className="marquee overflow-hidden border-y border-line bg-surface/50 py-6" aria-label={ui[locale].strip}>
      <div className="marquee-track flex w-max md:w-full md:justify-center md:px-5">
        <Row />
        <Row copy />
      </div>
    </div>
  );
}
