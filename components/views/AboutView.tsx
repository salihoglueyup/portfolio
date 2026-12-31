import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { Isveren } from "@/components/sections/Isveren";
import { Education, Experience, Skills, Volunteering } from "@/components/sections/Gecmis";
import { Bogaz } from "@/components/ui/Bogaz";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { Sayfa } from "@/components/ui/Sayfa";
import { getDonem } from "@/lib/bugun";
import { profiles } from "@/lib/data/profile";
import { metin } from "@/lib/donem";
import { GERI, ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { aboutGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

export async function AboutView({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].about;

  return (
    <Sayfa>
      <JsonLd data={aboutGraph(locale)} />
      <div className="satir overflow-x-clip">
        <Bogaz />
      </div>
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].about]]} kicker={`${profile.title}, ${profile.location}`} title={t.title}>
        <div className="space-y-3">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{metin(profile.availability, await getDonem())}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link href={paths[locale].section("iletisim")} transitionTypes={GERI} className="dugme dugme-dolu">
            <Mail className="size-4" /> {ui[locale].hero.contact}
          </Link>
          <Link href={paths[locale].resume} transitionTypes={ILERI} className="dugme">
            <FileText className="size-4" /> {t.resume}
          </Link>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="dugme">
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="dugme">
            <GithubIcon className="size-4" /> GitHub
          </a>
        </div>
      </PageHead>
      <Isveren locale={locale} />
      <Experience locale={locale} />
      <Volunteering locale={locale} />
      <Education locale={locale} />
      <Skills locale={locale} />
      <ClosingContact locale={locale} text={t.together} />
    </Sayfa>
  );
}
