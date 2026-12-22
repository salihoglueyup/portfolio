import type { Locale } from "@/lib/i18n";
import { BASE, bold, label, name, step, svg } from "./style";

const text = {
  tr: { emissions: "emisyon", price: "fiyat", rate: "2026 oranı", percent: "%2,5", report: "maliyet raporu", reportShort: "rapor" },
  en: { emissions: "emissions", price: "price", rate: "2026 rate", percent: "2.5%", report: "cost report", reportShort: "report" },
};

const MID = 168;
// 2026 uygulama oranı (%2,5) halkada gerçek açısıyla: 360 × 0,025 = 9 derece.
// Oran her yıl değişir; yazıdaki yıl ve değer proje metniyle (content/projeler/carbontrace.mdx) birlikte güncellenir.
const ARC = 2 * Math.PI * 46 * 0.025;

/**
 * CarbonTrace'in maliyet kolu (lib/data/flows.ts): emisyon × karbon fiyatı × o yılın oranı, sonunda PDF rapor.
 * Mevzuat yardımcısı kolu çizilmez. Kare sayısı temsilîdir, gerçek veri göstermez.
 */
export function CarbonTraceDrawing({ locale }: { locale: Locale }) {
  const t = text[locale];
  return (
    <svg {...svg}>
      {/* Emisyon kalemleri */}
      <g stroke="var(--color-accent)" {...step(0)}>
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={i}
            x={34 + (i % 4) * 30}
            y={MID - 57 + Math.floor(i / 4) * 30}
            width="24"
            height="24"
            rx="4"
            fill="var(--color-accent)"
            fillOpacity="0.14"
          />
        ))}
      </g>
      <g {...step(1)}>
      {/* Çarpı ve karbon fiyatı */}
      <path d={`M162 ${MID - 7}l14 14m0-14l-14 14`} stroke="var(--color-field)" className={bold} />
      <circle cx="236" cy={MID} r="46" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path d={`M251 ${MID - 14}a20 20 0 1 0 0 28M211 ${MID - 5}h28M211 ${MID + 5}h24`} stroke="var(--color-fg)" className={bold} />
      </g>
      <g {...step(2)}>
      {/* Çarpı ve o yılın oranı */}
      <path d={`M297 ${MID - 7}l14 14m0-14l-14 14`} stroke="var(--color-field)" className={bold} />
      <circle cx="376" cy={MID} r="46" stroke="var(--color-field)" strokeOpacity="0.45" style={{ strokeWidth: 10 }} />
      <circle
        cx="376"
        cy={MID}
        r="46"
        stroke="var(--color-accent)"
        strokeLinecap="butt"
        strokeDasharray={`${ARC} 400`}
        transform={`rotate(-90 376 ${MID})`}
        style={{ strokeWidth: 10 }}
      />
      <text x="376" y={MID - 68} textAnchor="middle" className={name}>
        {t.percent}
      </text>
      </g>
      <g {...step(3)}>
      <path d={`M440 ${MID}h32M466 ${MID - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* PDF rapor */}
      <path d={`M488 ${MID - 78}h82l30 30v126h-112z`} stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path d={`M570 ${MID - 78}v30h30`} stroke="var(--color-accent)" />
      <g stroke="var(--color-field)" className={bold}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M506 ${MID - 28 + i * 21}h${[74, 60, 70, 42][i]}`} />
        ))}
      </g>
      </g>
      <g textAnchor="middle" className={label}>
        <text x="91" y={BASE}>{t.emissions}</text>
        <text x="236" y={BASE}>{t.price}</text>
        <text x="376" y={BASE}>{t.rate}</text>
        <text x="544" y={BASE} className="@md:hidden">{t.reportShort}</text>
        <text x="544" y={BASE} className="hidden @md:block">{t.report}</text>
      </g>
    </svg>
  );
}
