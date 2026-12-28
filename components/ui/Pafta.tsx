import { drawings } from "@/components/ui/drawings";
import { PARTS } from "@/components/ui/drawings/bolumler";
import { LEFT } from "@/components/ui/drawings/shareSvg";
import type { Locale } from "@/lib/i18n";

/** Projenin çizimi, bulunduğu çerçevede yatay ortalı (`.pafta` içinde durur) */
export function SistemCizimi({ proje }: { proje: string }) {
  const Drawing = drawings[proje];
  if (!Drawing) return null;
  return (
    <span className="block" style={{ translate: `${((16 - LEFT[proje]) / 640) * 100}%` }}>
      <Drawing />
    </span>
  );
}

/** Çerçeveli sistem çizimi ve bölümlerinin adları (components/ui/drawings). Aynı akış sayfada yazıyla da durduğu için ekran okuyucudan gizlidir. */
export function Pafta({ proje, locale, className = "my-7" }: { proje: string; locale: Locale; className?: string }) {
  const parts = PARTS[proje];
  if (!drawings[proje] || !parts) throw new Error(`components/ui/Pafta.tsx: "${proje}" çizimi yok`);
  return (
    <div aria-hidden="true" className={`pafta grafik ${className}`}>
      <SistemCizimi proje={proje} />
      <div className="relative grid border-t border-line bg-bg" style={{ gridTemplateColumns: parts.widths.map((w) => `minmax(0, ${w}fr)`).join(" ") }}>
        {parts[locale].map((part) => (
          <span key={part} className="bilgi border-line px-1 py-2 text-center leading-snug wrap-anywhere hyphens-auto not-first:border-l max-sm:text-xs sm:px-2">
            {part}
          </span>
        ))}
      </div>
    </div>
  );
}
