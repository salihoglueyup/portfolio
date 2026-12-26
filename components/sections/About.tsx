import { Bolum, Satir } from "@/components/ui/Bolum";
import { profiles } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function About({ locale }: { locale: Locale }) {
  return (
    <Bolum id="hakkimda" title={ui[locale].about.title}>
      <Satir className="space-y-3">
        {profiles[locale].about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Satir>
    </Bolum>
  );
}
