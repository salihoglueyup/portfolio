import Link from "next/link";
import { ArrowRight, FileText, MapPin } from "lucide-react";
import { Process } from "@/components/sections/Process";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Ben ve çalışma şeklim: solda kim olduğum, sağda işin adımları. */
export function About({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;
  return (
    <section id="hakkimda" className="section-glow mx-auto grid max-w-6xl gap-16 px-5 py-24 lg:grid-cols-2 lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{t.label}</p>
        <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
          {t.hello} {profile.name.split(" ")[0]}.
        </h2>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-3.5" aria-hidden="true" /> {profile.location}
        </p>
        <div className="mt-7 space-y-4 text-lg leading-relaxed text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-6 leading-relaxed text-muted">
          <span className="text-fg">{t.uses}</span> {profile.featuredSkills.join(", ")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={paths[locale].about} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent">
            {t.more} <ArrowRight className="size-4" />
          </Link>
          <Link href={paths[locale].resume} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent">
            <FileText className="size-4" /> {ui[locale].resume.title}
          </Link>
        </div>
      </div>
      <Process locale={locale} />
    </section>
  );
}
