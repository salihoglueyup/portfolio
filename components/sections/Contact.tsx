import { Mail } from "lucide-react";
import { BriefForm } from "@/components/ui/BriefForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profile } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { features } from "@/lib/server/env";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const pill =
  "inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent";

export function Contact({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  return (
    <section id="iletisim" className="mx-auto max-w-6xl px-5 py-24">
      <div className="relative isolate overflow-hidden rounded-3xl border border-accent/30 bg-linear-to-b from-surface to-bg px-6 py-16 sm:px-10 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:py-20">
        <div aria-hidden="true" className="grid-bg -z-10" />
        <div aria-hidden="true" className="cta-glow" />
        {/* Sol: davet ve doğrudan iletişim yolları */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-medium tracking-tight sm:text-5xl lg:text-4xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted lg:mx-0">{t.lead}</p>
          <p className="mt-6 break-all font-mono text-sm text-accent">{profile.email}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
            >
              <Mail className="size-4" /> {t.send}
            </a>
            <CopyEmailButton locale={locale} email={profile.email} />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={pill}>
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={pill}>
              <GithubIcon className="size-4" /> GitHub
            </a>
          </div>
        </div>
        {/* Sağ: teklif formu */}
        <BriefForm
          locale={locale}
          email={profile.email}
          services={servicesByLocale[locale].map((s) => s.title)}
          siteKey={features.contact() ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined}
        />
      </div>
    </section>
  );
}
