import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Bölüm ayracı: kullanılan teknolojiler. Hareketsizdir, dar ekranda alt satıra geçer. */
export function TechStrip({ locale }: { locale: Locale }) {
  return (
    <div className="border-y border-line bg-surface/50 px-5 py-6">
      <ul aria-label={ui[locale].strip} className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-10">
        {profile.featuredSkills.map((skill) => (
          <li key={skill} className="flex items-center gap-2.5 whitespace-nowrap font-mono text-sm text-fg/80">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
