import { AppWindow, Clock, CodeXml, MapPin, type LucideIcon } from "lucide-react";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { Saat } from "@/components/ui/Saat";
import { Simge } from "@/components/ui/Simge";
import { profiles } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Ana sayfa: kısa bilgiler ve kendimi anlattığım iki paragraf. Mezuniyet ve gönüllülük paragrafta geçtiği için bilgilerde yinelenmez. */
export function About({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale];
  const facts: { icon: LucideIcon; text: React.ReactNode }[] = [
    { icon: CodeXml, text: profile.roles[0] },
    { icon: AppWindow, text: profile.roles[1] },
    { icon: MapPin, text: profile.location },
    {
      icon: Clock,
      text: (
        <>
          <Saat locale={locale} /> <span className="text-muted">{`// ${t.hero.clock}`}</span>
        </>
      ),
    },
  ];

  return (
    <Bolum id="hakkimda" title={t.about.title}>
      <Satir className="space-y-3">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Satir>
      <div className="satir">
        <ul aria-label={t.hero.facts} className="ic grid gap-x-8 gap-y-3 py-4 font-mono text-sm md:grid-flow-col md:grid-cols-2 md:grid-rows-2">
          {facts.map(({ icon, text }, i) => (
            <li key={i} className="flex items-center gap-3.5">
              <Simge icon={icon} />
              <span className="min-w-0">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Bolum>
  );
}
