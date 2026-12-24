import { Mail } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const link = "inline-flex items-center gap-2 py-2 underline underline-offset-4 hover:text-accent";

export function Contact({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  return (
    <section id="iletisim" className="sayfa grid grid-cols-1 gap-14 pb-24 pt-14 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
      {/* Sol: davet ve doğrudan iletişim yolları */}
      <div>
        <h2 className="text-[min(2.25rem,11.25vw)] sm:text-6xl">{t.title}</h2>
        <p className="mt-5 max-w-[34em] text-lg text-muted">{t.lead}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg hover:bg-fg"
          >
            <Mail className="size-4" /> {t.send}
          </a>
          <CopyEmailButton locale={locale} email={profile.email} />
        </div>
        <p className="mt-5 wrap-anywhere text-muted">{profile.email}</p>
        <div className="mt-3 flex flex-wrap gap-x-7">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
            <GithubIcon className="size-4" /> GitHub
          </a>
        </div>
      </div>
      {/* Sağ: teklif formu */}
      <ContactForm locale={locale} />
    </section>
  );
}
