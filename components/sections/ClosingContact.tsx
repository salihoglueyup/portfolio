import Link from "next/link";
import { Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/lib/data/profile";
import { contactHref } from "@/lib/related";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Sayfa sonundaki kısa davet. Hizmet verilirse konusu seçili forma götürür, yoksa ana sayfadaki forma. */
export function ClosingContact({ locale, text, service }: { locale: Locale; text: string; service?: Service }) {
  return (
    <section className="no-print mt-14 grid gap-8 border-t border-line pt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
      <p className="max-w-[24em] text-balance font-baslik text-2xl leading-tight sm:text-3xl">{text}</p>
      <div className="flex flex-wrap gap-3">
        <Link
          href={contactHref(locale, service)}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg hover:bg-fg"
        >
          <Mail className="size-4" /> {ui[locale].hero.contact}
        </Link>
        <CopyEmailButton locale={locale} email={profile.email} />
      </div>
    </section>
  );
}
