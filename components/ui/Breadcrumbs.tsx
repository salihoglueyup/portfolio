import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { GERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/**
 * Görünür sayfa yolu. Yapılandırılmış verideki BreadcrumbList (lib/jsonld.ts) ile aynı öğeleri
 * alır; ana sayfa otomatik eklenir, son öğe bulunulan sayfadır.
 */
export function Breadcrumbs({ locale, items }: { locale: Locale; items: [name: string, path: string][] }) {
  const all: [string, string][] = [[ui[locale].breadcrumbHome, paths[locale].home], ...items];
  return (
    <nav aria-label={ui[locale].breadcrumbLabel} className="no-print">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-muted">
        {all.map(([name, path], i) => {
          const last = i === all.length - 1;
          return (
            // Son öğe kalan yere sığacak kadar kısalır (tam adı hemen altta başlıkta yazıyor); büyük yazıda yer kalmazsa alt satıra iner
            <li key={path} className={`flex items-center gap-1.5 ${last ? "min-w-16 flex-1 basis-16" : "shrink-0"}`}>
              {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 opacity-60" />}
              {last ? (
                <span aria-current="page" className="truncate text-fg">
                  {name}
                </span>
              ) : (
                <Link href={path} transitionTypes={GERI} className="hover:text-fg">
                  {name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
