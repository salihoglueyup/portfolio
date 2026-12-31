import Link from "next/link";
import { FileText } from "lucide-react";
import { IsTeklifiBaglantisi } from "@/components/sections/IsTeklifiBaglantisi";
import { Bilgi } from "@/components/ui/Bilgi";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { getDonem } from "@/lib/bugun";
import { profiles } from "@/lib/data/profile";
import { metin } from "@/lib/donem";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Hakkımda'daki işe alım bölümü: pozisyon, başlangıç, çalışma şekli, diller. Satırlar lib/data/profile.ts'teki `hiring`. */
export async function Isveren({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const donem = await getDonem();
  return (
    <Bolum id="ise-alim" title={t.hiring.title}>
      <Satir>
        <dl className="space-y-2.5">
          {profiles[locale].hiring.map(([name, value]) => (
            <Bilgi key={name} name={name}>
              {metin(value, donem)}
            </Bilgi>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <IsTeklifiBaglantisi locale={locale} />
          <Link href={paths[locale].resume} transitionTypes={ILERI} className="dugme">
            <FileText className="size-4" /> {t.resume.title}
          </Link>
        </div>
      </Satir>
    </Bolum>
  );
}
