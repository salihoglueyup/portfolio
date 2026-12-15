import Link from "next/link";
import { Award, Briefcase, GraduationCap, FileText, HeartHandshake, Mail, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { Monogram } from "@/components/ui/Monogram";
import { profiles } from "@/lib/data/profile";
import { resume, type Entry } from "@/lib/data/resume";
import { paths, type Locale } from "@/lib/i18n";
import { aboutGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

function Timeline({ id, title, icon: Icon, entries }: { id: string; title: string; icon: typeof Award; entries: Entry[] }) {
  return (
    <section id={id} className="mt-16">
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

function Certificates({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="mt-16">
      <h2 className="flex items-center gap-3 text-xl font-medium tracking-tight">
        <span className="rounded-lg border border-accent/30 bg-accent/10 p-2 text-accent">
          <Award className="size-5" />
        </span>
        {title}
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {entries.map((entry) => (
          <li key={`${entry.place}-${entry.role}`} className="reveal rounded-xl border border-line bg-surface/60 p-4">
            <p className="font-mono text-[11px] text-muted">{entry.period}</p>
            <p className="mt-1.5 font-medium leading-snug">{entry.role}</p>
            <p className="mt-1 text-sm text-accent">{entry.place}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Geniş ekranda solda yapışkan kalan profil kartı */
function ProfileCard({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;
  const pill = "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-accent";
  return (
    <aside className="rounded-3xl border border-line bg-surface/60 p-6 lg:sticky lg:top-24">
      <div className="flex items-center gap-4">
        <Monogram className="size-14 shrink-0" />
        <div>
          <p className="font-medium">{profile.name}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-3.5" /> {profile.location}
          </p>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-accent">{profile.title}</p>

      <dl className="mt-6 space-y-4 border-t border-line pt-5">
        {profile.skillGroups.map((group) => (
          <div key={group.title}>
            <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{group.title}</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item} className="rounded-full border border-line px-2.5 py-1 text-xs">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
        <Link
          href={paths[locale].section("iletisim")}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-bg hover:bg-accent"
        >
          <Mail className="size-4" /> {ui[locale].hero.contact}
        </Link>
        <Link href={paths[locale].resume} className={`${pill} justify-center`}>
          <FileText className="size-4" /> {t.resume}
        </Link>
        <div className="grid grid-cols-2 gap-2">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${pill} justify-center`}>
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${pill} justify-center`}>
            <GithubIcon className="size-4" /> GitHub
          </a>
        </div>
      </div>
    </aside>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;
  const history = resume[locale];

  return (
    <main className="section-glow mx-auto max-w-6xl px-5 py-16">
      <JsonLd data={aboutGraph(locale)} />
      <Breadcrumbs locale={locale} items={[[t.title, paths[locale].about]]} />
      {/* Telefonda sıra: tanıtım, geçmiş, kart. Geniş ekranda kart solda iki satır boyunca yapışkan. */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-x-14 lg:gap-y-0">
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">{t.title}</h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {/* Geniş ekranda bu bağlantı soldaki kartta */}
          <Link href={paths[locale].resume} className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent lg:hidden">
            <FileText className="size-4" /> {t.resume}
          </Link>
        </div>
        <div className="min-w-0 max-lg:-mt-10 lg:col-start-2 lg:row-start-2">
          <Timeline id="deneyim" title={t.experience} icon={Briefcase} entries={history.experience} />
          <Timeline id="egitim" title={t.education} icon={GraduationCap} entries={history.education} />
          <Certificates title={t.certificates} entries={history.certificates} />
          <Timeline id="gonulluluk" title={t.volunteering} icon={HeartHandshake} entries={history.volunteering} />

          {/* Dar ekranda hemen altındaki kartta aynı düğme var */}
          <div className="mt-16 border-t border-line pt-8 max-lg:hidden">
            <p className="text-muted">{t.together}</p>
            <Link
              href={paths[locale].section("iletisim")}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
            >
              <Mail className="size-4" /> {ui[locale].hero.contact}
            </Link>
          </div>
        </div>
        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ProfileCard locale={locale} />
        </div>
      </div>
    </main>
  );
}
