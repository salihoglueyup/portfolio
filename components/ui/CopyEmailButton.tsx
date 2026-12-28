import { Copy } from "lucide-react";
import { KopyalaDugmesi } from "@/components/ui/Kopyala";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function CopyEmailButton({ locale, email }: { locale: Locale; email: string }) {
  const { copy, copied, failed } = ui[locale].contact;
  return <KopyalaDugmesi text={email} icon={<Copy className="size-4" />} labels={{ copy, copied, failed }} />;
}
