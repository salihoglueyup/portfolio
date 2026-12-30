import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, GraduationCap, HeartHandshake } from "lucide-react";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { Etiketler } from "@/components/ui/Etiketler";
import { Katki } from "@/components/ui/Katki";
import { Kayitlar } from "@/components/ui/Kayitlar";
import { profiles } from "@/lib/data/profile";
import { resume } from "@/lib/data/resume";
import { GERI, ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { projectsForSkill } from "@/lib/related";
import { ui } from "@/lib/ui";

type Props = { locale: Locale };

/** `kisa` (ana sayfa): son üç kayıt, Hakkımda bağlantısı ve GitHub katkıları */
export function Experience({ locale, kisa }: Props & { kisa?: boolean }) {
  const { experience } = resume[locale];
  return (
    <Bolum id="deneyim" title={ui[locale].about.experience} count={experience.length}>
      <Kayitlar icon={BriefcaseBusiness} entries={kisa ? experience.slice(0, 3) : experience} />
      {kisa && (
        <>
          {/* Kimlik, eğitim bölümü ana sayfadayken paylaşılmış /#egitim adresleri içindir */}
          <div id="egitim" className="satir">
            <Link href={paths[locale].about} transitionTypes={ILERI} className="ic flex items-center gap-1.5 py-3.5 font-[550] text-accent hover:bg-surface">
              {ui[locale].about.all} <ArrowRight className="size-4 shrink-0" />
            </Link>
          </div>
          <Satir>
            <Katki locale={locale} />
          </Satir>
        </>
      )}
    </Bolum>
  );
}

export function Education({ locale }: Props) {
  const { education, certificates } = resume[locale];
  return (
    <Bolum id="egitim" title={ui[locale].about.learning}>
      <Kayitlar icon={GraduationCap} entries={education} />
      <Kayitlar icon={BadgeCheck} entries={certificates} />
    </Bolum>
  );
}

export function Volunteering({ locale }: Props) {
  return (
    <Bolum id="gonulluluk" title={ui[locale].about.volunteering}>
      <Kayitlar icon={HeartHandshake} entries={resume[locale].volunteering} />
    </Bolum>
  );
}

/** Her aracın yanında kullanıldığı projeler; projesi olmayanlar grubun sonunda yan yana durur */
function UsedIn({ locale, items }: Props & { items: string[] }) {
  const skills = items.map((name) => ({ name, projects: projectsForSkill(locale, name) }));
  const others = skills.filter((s) => !s.projects.length).map((s) => s.name);
  return (
    <ul className="space-y-2.5">
      {skills
        .filter((s) => s.projects.length)
        .map(({ name, projects }) => (
          <li key={name} className="grid items-baseline gap-x-4 gap-y-1 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
            <Etiketler items={[name]} />
            <span className="text-[0.9375rem] text-muted">
              {projects.map(({ slug, title, via }, i) => (
                <span key={slug}>
                  {i > 0 && ", "}
                  <Link href={paths[locale].project(slug)} transitionTypes={GERI} className="underline decoration-line underline-offset-4 hover:text-accent">
                    {title}
                  </Link>
                  {via && ` (${via})`}
                </span>
              ))}
            </span>
          </li>
        ))}
      {others.length > 0 && (
        <li>
          <Etiketler items={others} />
        </li>
      )}
    </ul>
  );
}

/** Ana sayfa: en çok kullandığım araçlar, tek satırda. Hepsi ve kullanıldığı projeler Hakkımda'da. */
export function TopSkills({ locale }: Props) {
  return (
    <Bolum id="teknolojiler" title={ui[locale].projects.technologies} kucuk bant={false}>
      <div className="satir">
        <Etiketler items={profiles[locale].featuredSkills} className="ic py-3.5" />
      </div>
    </Bolum>
  );
}

/** Bütün araçlar, kullanıldığı projelerle */
export function Skills({ locale }: Props) {
  return (
    <Bolum id="teknolojiler" title={ui[locale].projects.technologies}>
      {profiles[locale].skillGroups.map((group) => (
        <div key={group.title} className="satir">
          <div className="ic grid items-baseline gap-x-4 gap-y-2 py-3.5 md:grid-cols-[12.5rem_minmax(0,1fr)]">
            <h3 className="font-semibold">{group.title}</h3>
            <UsedIn locale={locale} items={group.items} />
          </div>
        </div>
      ))}
    </Bolum>
  );
}
