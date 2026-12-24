import Link from "next/link";
import { BogazFilmi } from "@/components/ui/BogazFilmi";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const link = "text-fg underline decoration-fg/40 underline-offset-4 hover:text-accent hover:decoration-accent";

/** Giriş: kâğıttan kesilmiş Boğaz'ın üstünde ne yaptığım */
export function Hero({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale];

  return (
    <BogazFilmi locale={locale}>
      <div className="sayfa pt-24 md:pt-[clamp(5.5rem,8.5vw,9rem)]">
        <h1 className="max-w-[12em] text-[clamp(min(2.4rem,12vw),5vw,5rem)] leading-[1.08]">{profile.headline}</h1>
        <p className="mt-4 text-lg md:max-w-[min(36em,54vw)] md:text-xl">{profile.tagline}</p>
        {/* İşe alımcıya kısa yol: özgeçmiş ve kod */}
        <p className="mt-2">
          {t.hero.hiring}{" "}
          <Link href={paths[locale].resume} className={link}>
            {t.resume.title}
          </Link>
          {" · "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
        </p>
      </div>
    </BogazFilmi>
  );
}
