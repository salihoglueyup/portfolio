import { BadgeCheck, BriefcaseBusiness, GraduationCap, HeartHandshake } from "lucide-react";
import { Bolum } from "@/components/ui/Bolum";
import { Etiketler } from "@/components/ui/Etiketler";
import { Kayitlar } from "@/components/ui/Kayitlar";
import { profiles } from "@/lib/data/profile";
import { resume } from "@/lib/data/resume";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

type Props = { locale: Locale };

export function Experience({ locale }: Props) {
  const { experience } = resume[locale];
  return (
    <Bolum id="deneyim" title={ui[locale].about.experience} count={experience.length}>
      <Kayitlar icon={BriefcaseBusiness} entries={experience} />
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

export function Skills({ locale }: Props) {
  return (
    <Bolum id="teknolojiler" title={ui[locale].projects.technologies}>
      {profiles[locale].skillGroups.map((group) => (
        <div key={group.title} className="satir">
          <div className="ic grid items-baseline gap-x-4 gap-y-2 py-3.5 md:grid-cols-[12.5rem_minmax(0,1fr)]">
            <h3 className="font-semibold">{group.title}</h3>
            <Etiketler items={group.items} />
          </div>
        </div>
      ))}
    </Bolum>
  );
}
