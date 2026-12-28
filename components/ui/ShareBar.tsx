import { Link2 } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/Icons";
import { KopyalaDugmesi } from "@/components/ui/Kopyala";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Yazı sonunda paylaşım: bağlantıyı kopyala ve LinkedIn. Yalnızca sayfa adresi gönderilir. */
export function ShareBar({ locale, url }: { locale: Locale; url: string }) {
  const { blog, contact } = ui[locale];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted">{blog.share}</span>
      <KopyalaDugmesi text={url} icon={<Link2 className="size-4" />} labels={{ copy: blog.copyLink, copied: contact.copied, failed: contact.failed }} />
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="dugme"
      >
        <LinkedinIcon className="size-4" /> LinkedIn
      </a>
    </div>
  );
}
