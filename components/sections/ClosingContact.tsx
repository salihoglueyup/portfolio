import Link from "next/link";
import { Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/lib/data/profile";
import { GERI, ILERI } from "@/lib/gecis";
import { contactHref } from "@/lib/related";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Sayfa sonundaki kısa davet. Hizmet verilirse konusu seçili forma götürür, yoksa ana sayfadaki iletişim bölümüne. `ileri`: hizmetler menüde bulunulan sayfanın sağındadır. */
export function ClosingContact({ locale, text, service, ileri }: { locale: Locale; text: string; service?: Service; ileri?: boolean }) {
  return (
    <>
      <div aria-hidden="true" className="bant" />
      <section className="satir no-print">
        <div className="ic py-6">
          <p className="text-xl font-semibold leading-snug tracking-tight">{text}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link href={contactHref(locale, service)} transitionTypes={ileri && service ? ILERI : GERI} className="dugme dugme-dolu">
              <Mail className="size-4" /> {ui[locale].hero.contact}
            </Link>
            <CopyEmailButton locale={locale} email={profile.email} />
          </div>
        </div>
      </section>
    </>
  );
}
