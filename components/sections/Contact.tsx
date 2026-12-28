import { Mail, PenLine } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { LinkedinIcon } from "@/components/ui/Icons";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { features } from "@/lib/server/env";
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
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="dugme">
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
        </div>
        <p className="bilgi mt-3 wrap-anywhere">{profile.email}</p>
      </Satir>
      {/* Form sunucudan göndermiyorsa yalnızca e-postayı hazırlar; başlığı da öyle söyler */}
      <AcilirSatir open hash="#iletisim" icon={PenLine} title={features.contact() ? ui[locale].brief.title : ui[locale].brief.titleDraft}>
        <ContactForm locale={locale} title={ui[locale].brief.titleHere} />
      </AcilirSatir>
    </Bolum>
  );
}
