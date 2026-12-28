import Link from "next/link";
import { AppWindow, BriefcaseBusiness, Clock, CodeXml, FileText, GraduationCap, HeartHandshake, Mail, MapPin, type LucideIcon } from "lucide-react";
import { Cizim, Kule } from "@/components/ui/Cizim";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Katki } from "@/components/ui/Katki";
import { Saat } from "@/components/ui/Saat";
import { Simge } from "@/components/ui/Simge";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Giriş: teknik çizim, ad, tanıtım cümlesi ve düğmeler; altında kısa bilgiler ve GitHub katkıları */
export function Hero({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].hero;
  const facts: { icon: LucideIcon; text: React.ReactNode }[] = [
    { icon: CodeXml, text: profile.roles[0] },
    { icon: AppWindow, text: profile.roles[1] },
    { icon: GraduationCap, text: t.degree },
    { icon: MapPin, text: profile.location },
    {
      icon: Clock,
      text: (
        <>
          <Saat locale={locale} /> <span className="text-muted">{`// ${t.clock}`}</span>
        </>
      ),
    },
    { icon: HeartHandshake, text: t.volunteer },
  ];

  return (
    <section aria-label={profile.name}>
      <div className="satir overflow-x-clip">
        <Cizim label={t.drawing} />
      </div>
      <div className="satir">
        <div className="grid grid-cols-[min(7rem,28vw)_minmax(0,1fr)] md:grid-cols-[8rem_minmax(0,1fr)]">
          <Kule label={t.tower} />
          <div className="flex flex-col justify-end border-l border-line max-md:justify-center">
            <h1 className="ic py-1 text-[clamp(min(1.65rem,7.2vw),5.6vw,2.35rem)] font-[620] leading-[1.15] tracking-tight md:border-t md:border-line">
              {profile.name}
            </h1>
            <p className="ic border-t border-line py-2 font-mono text-[0.8125rem] text-muted md:text-[0.9063rem]">{profile.headline}</p>
          </div>
        </div>
      </div>
      <div className="satir">
        <div className="ic py-4">
          <p className="text-[1.0625rem]">{profile.intro}</p>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <a href="#iletisim" className="dugme dugme-dolu">
              <Mail className="size-4" /> {t.contact}
            </a>
            <Link href={paths[locale].resume} className="dugme">
              <FileText className="size-4" /> {ui[locale].resume.title}
            </Link>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="dugme">
              <GithubIcon className="size-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="dugme">
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="bant" />
      <div className="satir">
        <ul aria-label={t.facts} className="ic grid gap-x-8 gap-y-3 py-4 font-mono text-sm md:grid-flow-col md:grid-cols-2 md:grid-rows-3">
          {facts.map(({ icon, text }, i) => (
            <li key={i} className="flex items-center gap-3.5">
              <Simge icon={icon} />
              <span className="min-w-0">{text}</span>
            </li>
          ))}
        </ul>
        {profile.availability && (
          <p className="ic flex items-center gap-3.5 border-t border-dashed border-line py-3 text-[0.9375rem]">
            <Simge icon={BriefcaseBusiness} />
            <span className="min-w-0">{profile.availability}</span>
          </p>
        )}
      </div>
      <div className="satir">
        <div className="ic py-4">
          <Katki locale={locale} />
        </div>
      </div>
    </section>
  );
}
