import { BriefForm, type BriefFormProps } from "@/components/ui/BriefForm";
import { profile } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { features } from "@/lib/server/env";

/**
 * Teklif formunu sitenin bilgileriyle kurar; ana sayfada ve hizmet sayfalarında aynı form kullanılır.
 * Hazır cümleler hizmetlerin "ne zaman işine yarar" maddelerinden gelir: konu seçiliyse onunkiler,
 * değilse her hizmetten ilki.
 */
export function ContactForm(props: Pick<BriefFormProps, "locale" | "defaultService" | "title" | "id" | "className">) {
  const services = servicesByLocale[props.locale];
  const chosen = services.find((s) => s.title === props.defaultService);
  const examples = chosen
    ? chosen.signs.map((text) => ({ service: chosen.title, text }))
    : services.map((s) => ({ service: s.title, text: s.signs[0] }));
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
