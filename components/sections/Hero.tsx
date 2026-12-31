import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { Cizim, Kule } from "@/components/ui/Cizim";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { getDonem } from "@/lib/bugun";
import { profiles } from "@/lib/data/profile";
import { metin } from "@/lib/donem";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Giriş: teknik çizim, ad, tanıtım cümlesi ve düğmeler */
export async function Hero({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale].hero;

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
          <p className="mt-1 text-[0.9375rem] text-muted">
            {metin(profile.availability, await getDonem())}{" "}
            <Link href={`${paths[locale].about}#ise-alim`} transitionTypes={ILERI} className="inline-block text-accent underline underline-offset-4 hover:text-fg">
              {ui[locale].hiring.link}
            </Link>
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <a href="#iletisim" className="dugme dugme-dolu">
              <Mail className="size-4" /> {t.contact}
            </a>
            <Link href={paths[locale].resume} transitionTypes={ILERI} className="dugme">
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
    </section>
  );
}
