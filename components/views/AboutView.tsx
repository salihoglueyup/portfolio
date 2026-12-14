import Link from "next/link";
import { Award, Briefcase, GraduationCap, FileText, HeartHandshake, Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { profiles } from "@/lib/data/profile";
import { resume, type Entry } from "@/lib/data/resume";
import { paths, type Locale } from "@/lib/i18n";
import { aboutGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

function Timeline({ title, icon: Icon, entries }: { title: string; icon: typeof Award; entries: Entry[] }) {
  return (
    <section className="mt-16">
      <h2 className="flex items-center gap-3 text-xl font-medium tracking-tight">
        <span className="rounded-lg border border-accent/30 bg-accent/10 p-2 text-accent">
          <Icon className="size-5" />
        </span>
        {title}
      </h2>
      <ol className="mt-6 border-l border-line">
        {entries.map((entry) => (
          <li key={`${entry.place}-${entry.role}`} className="reveal relative pb-8 pl-6 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-accent" />
            <p className="font-mono text-xs text-muted">{entry.period}</p>
            <h3 className="mt-1.5 font-medium">{entry.role}</h3>
            <p className="text-sm text-accent">{entry.place}</p>
            {entry.summary && <p className="mt-2 leading-relaxed text-muted">{entry.summary}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;
  const history = resume[locale];

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={aboutGraph(locale)} />
      <Breadcrumbs locale={locale} items={[[t.title, paths[locale].about]]} />
      <h1 className="mt-8 text-4xl font-medium tracking-tight sm:text-5xl">{t.title}</h1>
      <p className="mt-4 text-accent">{profile.title}</p>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Timeline title={t.experience} icon={Briefcase} entries={history.experience} />
      <Timeline title={t.education} icon={GraduationCap} entries={history.education} />
      <Timeline title={t.certificates} icon={Award} entries={history.certificates} />
      <Timeline title={t.volunteering} icon={HeartHandshake} entries={history.volunteering} />

      <div className="mt-16 border-t border-line pt-8">
        <p className="text-muted">{t.together}</p>
        <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href={paths[locale].section("iletisim")}
          className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
        >
          <Mail className="size-4" /> {ui[locale].hero.contact}
        </Link>
        <Link
          href={paths[locale].resume}
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm hover:border-accent"
        >
          <FileText className="size-4" /> {t.resume}
        </Link>
        </div>
      </div>
    </main>
  );
}
