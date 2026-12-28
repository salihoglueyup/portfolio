import { BriefForm, type BriefFormProps } from "@/components/ui/BriefForm";
import { profile } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { features } from "@/lib/server/env";

/**
 * Teklif formunu sitenin bilgileriyle kurar; ana sayfada ve hizmet sayfalarında aynı form kullanılır.
 * Hazır cümleler hizmetlerin "ne zaman işine yarar" maddelerinden gelir.
 */
export function ContactForm(props: Pick<BriefFormProps, "locale" | "defaultService" | "title" | "id">) {
  const services = servicesByLocale[props.locale];
  const examples = services.flatMap((s) => s.signs.map((text) => ({ service: s.title, text })));
  return (
    <BriefForm
      {...props}
      email={profile.email}
      examples={examples}
      services={services.map((s) => s.title)}
      siteKey={features.contact() ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined}
    />
  );
}
