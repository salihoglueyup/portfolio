import { Facts } from "@/components/sections/Facts";
import { Process } from "@/components/sections/Process";
import { profiles } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Ben ve çalışma şeklim: solda kim olduğum, sağda işin adımları. */
export function About({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;
  return (
    <section id="hakkimda" className="sayfa grid grid-cols-1 gap-14 py-14 md:py-16 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="text-3xl sm:text-5xl">
          {t.hello} {profile.name.split(" ")[0]}.
        </h2>
        <p className="mt-4 text-accent">
          {profile.title}, {profile.location}
        </p>
        <div className="mt-5 max-w-[34em] space-y-4 text-lg text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <span className="text-fg">{t.uses}</span> {profile.featuredSkills.join(", ")}
          </p>
        </div>
        <Facts locale={locale} />
      </div>
      <Process locale={locale} />
    </section>
  );
}
