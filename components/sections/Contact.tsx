import { Mail, PenLine } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Contact({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  return (
    <Bolum id="iletisim" title={t.title}>
      <Satir>
        <p>{t.lead}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <a href={`mailto:${profile.email}`} className="dugme dugme-dolu">
            <Mail className="size-4" /> {t.send}
          </a>
          <CopyEmailButton locale={locale} email={profile.email} />
          <span className="bilgi wrap-anywhere md:ml-1.5">{profile.email}</span>
        </div>
      </Satir>
      <AcilirSatir icon={PenLine} title={ui[locale].brief.title}>
        <ContactForm locale={locale} title={ui[locale].brief.titleHere} />
      </AcilirSatir>
    </Bolum>
  );
}
