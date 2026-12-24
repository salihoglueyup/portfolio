import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { Bogaz, PageHead } from "@/components/ui/PageHead";
import { RuledSection } from "@/components/ui/RuledSection";
import { profiles } from "@/lib/data/profile";
import { resume, type Entry } from "@/lib/data/resume";
import { paths, type Locale } from "@/lib/i18n";
import { aboutGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

const link = "inline-flex items-center gap-2 py-2 underline underline-offset-4 hover:text-accent";

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <ol className="space-y-7">
      {entries.map((entry) => (
        <li key={`${entry.place}-${entry.role}`} className="grid gap-x-10 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h3 className="text-lg font-semibold">{entry.role}</h3>
            <p className="text-accent">{entry.place}</p>
          </div>
          <p className="text-muted">{entry.period}</p>
          {entry.summary && <p className="mt-1.5 max-w-[44em] text-muted">{entry.summary}</p>}
        </li>
      ))}
    </ol>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;
  const history = resume[locale];

  return (
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={aboutGraph(locale)} />
      <PageHead
        locale={locale}
        crumbs={[[t.title, paths[locale].about]]}
        kicker={`${profile.title}, ${profile.location}`}
        title={t.title}
        picture={<Bogaz />}
      >
        <div className="mt-6 max-w-[38em] space-y-4 text-lg text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            href={paths[locale].section("iletisim")}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg hover:bg-fg"
          >
            <Mail className="size-4" /> {ui[locale].hero.contact}
          </Link>
          <Link href={paths[locale].resume} className={link}>
            <FileText className="size-4" /> {t.resume}
          </Link>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
            <GithubIcon className="size-4" /> GitHub
          </a>
        </div>
      </PageHead>

      <div className="mt-14">
        <RuledSection id="deneyim" title={t.experience}>
          <Entries entries={history.experience} />
        </RuledSection>
        <RuledSection id="beceriler" title={ui[locale].resume.skills}>
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {profile.skillGroups.map((group) => (
              <div key={group.title}>
                <dt className="font-semibold">{group.title}</dt>
                <dd className="mt-1 text-muted">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </RuledSection>
        <RuledSection id="egitim" title={t.education}>
          <Entries entries={history.education} />
        </RuledSection>
        <RuledSection title={t.certificates}>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {history.certificates.map((entry) => (
              <li key={`${entry.place}-${entry.role}`}>
                <h3 className="text-lg font-semibold">{entry.role}</h3>
                <p className="text-accent">{entry.place}</p>
                <p className="text-muted">{entry.period}</p>
              </li>
            ))}
          </ul>
        </RuledSection>
        <RuledSection id="gonulluluk" title={t.volunteering}>
          <Entries entries={history.volunteering} />
        </RuledSection>
      </div>
      <ClosingContact locale={locale} text={t.together} />
    </main>
  );
}
