import { drawings } from "@/components/ui/drawings";
import type { Locale } from "@/lib/i18n";

// Çizimin üç bölümünün adı; sütunlar çizimdeki yerlerine göre hizalanır.
const PARTS: Record<string, Record<Locale, string[]>> = {
  univercity: {
    tr: ["Kayıtlar", "Soru ve en yakın 5 parça", "Yanıt ve kaynakları"],
    en: ["Records", "The question and its 5 closest parts", "The answer and its sources"],
  },
};

/** Sistem çizimi (components/ui/drawings). Aynı akış hemen altında yazıyla durduğu için ekran okuyucudan gizlidir. */
export function Pafta({ proje, locale }: { proje: string; locale: Locale }) {
  const Drawing = drawings[proje];
  const parts = PARTS[proje]?.[locale];
  if (!Drawing || !parts) throw new Error(`components/ui/Pafta.tsx: "${proje}" (${locale}) çizimi yok`);
  return (
    <div aria-hidden="true" className="pafta my-7">
      <Drawing />
      <div className="grid grid-cols-[30fr_35fr_35fr] relative border-t border-line bg-bg">
        {parts.map((part) => (
          <span key={part} className="bilgi border-line px-2 py-2 text-center leading-snug not-first:border-l">
            {part}
          </span>
        ))}
      </div>
    </div>
  );
}
