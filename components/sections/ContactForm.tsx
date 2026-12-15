import { BriefForm, type BriefFormProps } from "@/components/ui/BriefForm";
import { profile } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { features } from "@/lib/server/env";

/** Teklif formunu sitenin bilgileriyle kurar; ana sayfada ve hizmet sayfalarında aynı form kullanılır. */
export function ContactForm(props: Pick<BriefFormProps, "locale" | "defaultService" | "title" | "id" | "className">) {
  return (
    <BriefForm
      {...props}
      email={profile.email}
      services={servicesByLocale[props.locale].map((s) => s.title)}
      siteKey={features.contact() ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined}
    />
  );
}
