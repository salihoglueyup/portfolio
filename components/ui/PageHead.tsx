import type { LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Simge } from "@/components/ui/Simge";
import type { Locale } from "@/lib/i18n";

/** İç sayfaların ortak başı: sayfa yolu, başlık, bilgi satırı, kısa metin; her biri kendi satırında. */
export function PageHead({
  locale,
  crumbs,
  icon,
  gecis,
  kicker,
  title,
  lead,
  long,
  children,
}: {
  locale: Locale;
  crumbs?: [name: string, path: string][];
  icon?: LucideIcon;
  /** Simgenin geçiş adı (Simge.tsx) */
  gecis?: string;
  kicker?: React.ReactNode;
  title: React.ReactNode;
  lead?: string;
  /** Cümle uzunluğundaki başlık (yazılar) bir boy küçük durur */
  long?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <>
      {crumbs && (
        <div className="satir no-print">
          <div className="ic py-2.5">
            <Breadcrumbs locale={locale} items={crumbs} />
          </div>
        </div>
      )}
      {!crumbs && <div aria-hidden="true" className="bant" />}
      <div className="satir">
        <div className="ic flex items-center gap-3.5 pb-2 pt-7">
          {icon && <Simge icon={icon} className="mt-1 size-9! [&>svg]:size-5" gecis={gecis} />}
          <h1
            className={`min-w-0 text-balance font-[620] tracking-tight ${long ? "text-[min(1.75rem,7.6vw)] leading-tight sm:text-[2.125rem] sm:leading-tight" : "text-[min(2.1rem,9vw)] leading-tight sm:text-[2.5rem]"}`}
          >
            {title}
          </h1>
        </div>
      </div>
      {kicker && (
        <div className="satir">
          <div className="ic bilgi py-2">{kicker}</div>
        </div>
      )}
      {(lead || children) && (
        <div className="satir">
          <div className="ic py-4">
            {lead && <p className="text-[1.0625rem]">{lead}</p>}
            {children}
          </div>
        </div>
      )}
    </>
  );
}
