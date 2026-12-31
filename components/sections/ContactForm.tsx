import { BriefForm, type BriefFormProps } from "@/components/ui/BriefForm";
import { HIRING } from "@/lib/brief";
import { getDonem } from "@/lib/bugun";
import { profile, profiles } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { metin } from "@/lib/donem";
import { features } from "@/lib/server/env";
import { ui } from "@/lib/ui";

/**
 * Teklif formunu sitenin bilgileriyle kurar; ana sayfada ve hizmet sayfalarında aynı form kullanılır.
 * Hazır cümleler hizmetlerin "ne zaman işine yarar" maddelerinden gelir.
 */
export async function ContactForm(props: Pick<BriefFormProps, "locale" | "defaultService" | "title" | "id">) {
  const services = servicesByLocale[props.locale];
  const hiring = HIRING[props.locale];
  const examples = [...services.flatMap((s) => s.signs.map((text) => ({ service: s.title, text }))), { service: hiring, text: ui[props.locale].hiring.example }];
  return (
    <BriefForm
      {...props}
      email={profile.email}
      note={metin(profiles[props.locale].formNote, await getDonem())}
      examples={examples}
      services={[...services.map((s) => s.title), hiring]}
      siteKey={features.contact() ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined}
    />
  );
}
