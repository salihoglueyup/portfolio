import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PrintButton } from "@/components/ui/PrintButton";
import { profiles } from "@/lib/data/profile";
import { RESUME_UPDATED, resume, type Entry } from "@/lib/data/resume";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

const bare = (url: string) => url.replace(/^https?:\/\//, "");

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 border-t border-line pt-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-16 print:mt-3.5 print:block print:border-0 print:pt-0">
      <h2 className="break-after-avoid text-xl print:border-b print:border-line print:pb-1 print:text-sm print:text-accent">{title}</h2>
      <div className="max-lg:mt-4 print:mt-0">{children}</div>
    </section>
  );
}

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <ul className="space-y-4 print:mt-1.5 print:space-y-1.5">
      {entries.map((e) => (
        <li key={`${e.place}-${e.role}`} className="break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 sm:flex-nowrap print:flex-nowrap">
            <p className="font-medium">
              {e.role} <span className="font-normal text-muted">· {e.place}</span>
            </p>
            <p className="shrink-0 text-sm text-muted">{e.period}</p>
          </div>
          {e.summary && <p className="mt-1 text-sm leading-relaxed text-muted print:mt-0 print:leading-snug">{e.summary}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Sitedeki bilgilerden üretilen, yazdırılabilir özgeçmiş. Telefon numarası bilerek yok. Yazdırınca A4 tek sayfaya sığar (e2e/sayfalar.e2e.ts denetler). */
export function ResumeView({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const history = resume[locale];
  const t = ui[locale];
  const projects = getProjects(locale).slice(0, 4);
  const contacts = [
    { href: `mailto:${profile.email}`, text: profile.email },
    { href: profile.siteUrl + (locale === "en" ? "/en" : ""), text: bare(profile.siteUrl) },
    { href: profile.github, text: bare(profile.github) },
    { href: profile.linkedin, text: bare(profile.linkedin) },
  ];

  return (
    <main className="sayfa pb-24 pt-12 print:max-w-none print:p-0 print:text-[9.5pt] print:leading-snug">
      <Breadcrumbs locale={locale} items={[[t.resume.title, paths[locale].resume]]} />
      <div className="no-print mb-10 mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <PrintButton label={t.resume.print} />
        <p className="text-sm text-muted">{t.resume.hint}</p>
      </div>

      <div>
        <h1 className="text-4xl sm:text-5xl print:text-3xl">{profile.name}</h1>
        <p className="mt-1 text-accent">{profile.title}</p>
        <p className="mt-1 text-xs text-muted">
          {t.resume.updated}: {t.months[Number(RESUME_UPDATED.slice(5)) - 1]} {RESUME_UPDATED.slice(0, 4)}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li>{profile.location}</li>
          {contacts.map((c) => (
            <li key={c.href} className="min-w-0">
              <a href={c.href} className="wrap-anywhere hover:text-fg">
                {c.text}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 max-w-[46em] space-y-2 leading-relaxed print:max-w-none text-muted print:mt-2.5 print:space-y-1 print:leading-snug">
        {profile.resumeSummary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <Block title={t.resume.skills}>
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 print:mt-1.5 print:grid-cols-2 print:gap-y-0.5">
          {profile.skillGroups.map((g) => (
            <div key={g.title} className="flex gap-2">
              <dt className="font-medium">{g.title}:</dt>
              <dd className="text-muted">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title={t.about.experience}>
        <Entries entries={history.experience} />
      </Block>

      <Block title={t.resume.projects}>
        <ul className="space-y-4 print:mt-1.5 print:space-y-1.5">
          {projects.map((p) => (
            <li key={p.slug} className="break-inside-avoid">
              <p className="font-medium">
                <Link href={paths[locale].project(p.slug)} className="hover:text-accent">
                  {p.title}
                </Link>{" "}
                <span className="font-normal text-muted">· {p.stack.slice(0, 4).join(", ")}</span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted print:mt-0 print:leading-snug">{p.summary}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t.about.education}>
        <Entries entries={history.education} />
      </Block>
      {/* Kâğıtta yan yana: özgeçmiş tek sayfaya sığsın */}
      <div className="print:grid print:grid-cols-2 print:gap-x-6">
        <Block title={t.about.certificates}>
          <Entries entries={history.certificates} />
        </Block>
        <Block title={t.about.volunteering}>
          <Entries entries={history.volunteering} />
        </Block>
      </div>
    </main>
  );
}
