import Link from "next/link";
import { Download } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PrintButton } from "@/components/ui/PrintButton";
import { Sayfa } from "@/components/ui/Sayfa";
import { profiles } from "@/lib/data/profile";
import { RESUME_PDF, RESUME_UPDATED, resume, type Entry } from "@/lib/data/resume";
import { GERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { resumeHash } from "@/lib/ozgecmisOzeti";
import { resumeProjects } from "@/lib/resumeProjects";
import { ui } from "@/lib/ui";

const bare = (url: string) => url.replace(/^https?:\/\//, "");

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="print:mt-1.5">
      <div aria-hidden="true" className="bant h-4!" />
      <div className="satir">
        <h2 className="ic break-after-avoid py-2 text-xl font-semibold leading-snug tracking-tight print:border-b print:border-line print:py-0 print:pb-1 print:text-sm print:text-accent">{title}</h2>
      </div>
      <div className="satir">
        <div className="ic py-4 print:py-0">{children}</div>
      </div>
    </section>
  );
}

/** `cizgili`: kayıtları solda duraklı bir çizgi bağlar (app/globals.css, `.deneyim`). Yalnızca sırayı gösterir, süreyi değil; kâğıtta yoktur. */
function Entries({ entries, cizgili }: { entries: Entry[]; cizgili?: boolean }) {
  return (
    <ul className={`space-y-4 print:mt-1 print:space-y-1 ${cizgili ? "deneyim" : ""}`}>
      {entries.map((e) => (
        <li key={`${e.place}-${e.role}`} className="break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 sm:flex-nowrap print:flex-nowrap">
            <p className="font-medium">
              {e.role} <span className="font-normal text-muted">· {e.place}{e.mode && `, ${e.mode}`}</span>
            </p>
            <p className="bilgi sm:shrink-0 print:shrink-0 print:font-sans print:text-[9pt]">{e.period}</p>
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
  const projects = resumeProjects(locale);
  const contacts = [
    { href: `mailto:${profile.email}`, text: profile.email },
    { href: profile.siteUrl + (locale === "en" ? "/en" : ""), text: bare(profile.siteUrl) },
    { href: profile.github, text: bare(profile.github) },
    { href: profile.linkedin, text: bare(profile.linkedin) },
  ];

  return (
    <Sayfa className="print:text-[9.5pt] print:leading-snug">
      <div className="satir no-print">
        <div className="ic py-2.5">
          <Breadcrumbs locale={locale} items={[[t.resume.title, paths[locale].resume]]} />
        </div>
      </div>
      <div className="satir no-print">
        <div className="ic flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
          <a href={RESUME_PDF[locale]} download className="dugme dugme-dolu">
            <Download className="size-4" /> {t.resume.download}
          </a>
          <PrintButton label={t.resume.print} />
        </div>
      </div>
      <div aria-hidden="true" className="bant" />

      <div className="satir" data-ozet={resumeHash(locale)}>
      <div className="ic py-4 print:py-0">
        <h1 className="text-[min(2.1rem,9vw)] font-[620] leading-tight tracking-tight sm:text-[2.5rem] print:text-2xl">{profile.name}</h1>
        {/* Kâğıtta konum ve tarih unvanın satırında durur, iletişim tek satıra sığar */}
        <div className="print:flex print:items-baseline print:justify-between">
        <p className="mt-1 text-accent">{profile.title}</p>
        <p className="mt-1 text-xs text-muted">
          <span className="hidden print:inline">{profile.location} · </span>
          {t.resume.updated}: {t.months[Number(RESUME_UPDATED.slice(5)) - 1]} {RESUME_UPDATED.slice(0, 4)}
        </p>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted print:mt-1.5 print:gap-x-3">
          <li className="print:hidden">{profile.location}</li>
          {contacts.map((c) => (
            <li key={c.href} className="min-w-0">
              <a href={c.href} className="wrap-anywhere hover:text-fg">
                {c.text}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm print:mt-1">
          {profile.resumeAvailability} {profile.workMode}.
        </p>
      </div>
      </div>

      <div className="satir">
      <div className="ic space-y-2 py-4 print:mt-2 print:space-y-1 print:py-0 print:leading-snug">
        {profile.resumeSummary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      </div>

      <Block title={t.resume.skills}>
        <dl className="grid gap-x-6 gap-y-2 text-sm print:mt-1 print:grid-cols-2 print:gap-y-0.5">
          {[...profile.skillGroups, { title: t.resume.languages, items: [profile.languages] }].map((g) => (
            <div key={g.title} className="grid gap-x-4 sm:grid-cols-[12.5rem_minmax(0,1fr)] print:flex print:gap-2">
              <dt className="font-medium print:shrink-0 print:whitespace-nowrap">
                {g.title}
                <span className="hidden print:inline">:</span>
              </dt>
              <dd className="text-muted">{g.items.map((item) => item.replaceAll(" ", "\u00a0")).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title={t.about.experience}>
        <Entries entries={history.experience} cizgili />
      </Block>

      <Block title={t.resume.projects}>
        <ul className="space-y-4 print:mt-1 print:space-y-1">
          {projects.map((p) => (
            <li key={p.slug} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-medium">
                  <Link href={paths[locale].project(p.slug)} transitionTypes={GERI} className="underline decoration-line underline-offset-4 hover:text-accent print:no-underline">
                    {p.title}
                  </Link>{" "}
                  <span className="font-normal text-muted">· {p.stack.slice(0, 4).join(", ")}</span>
                  {/* Kâğıtta tıklanamaz: kısa adres aynı satırda yazar */}
                  {(p.liveUrl ?? p.repoUrl) && <span className="hidden font-normal text-muted print:inline">{"\u00a0·"} <span className="whitespace-nowrap">{bare((p.liveUrl ?? p.repoUrl)!)}</span></span>}
                </p>
                <p className="bilgi flex shrink-0 gap-x-3 print:hidden">
                  {[
                    { href: p.liveUrl, text: t.projects.isLive },
                    { href: p.repoUrl, text: t.resume.code },
                  ].map(
                    ({ href, text }) =>
                      href && (
                        <a key={text} href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg">
                          {text}
                          <span className="sr-only"> ({p.title})</span>
                        </a>
                      ),
                  )}
                </p>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted print:mt-0 print:leading-snug">{p.text}</p>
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
    </Sayfa>
  );
}
