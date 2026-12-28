import { bold, svg } from "./style";

const MID = 168;
// 2026 uygulama oranı (%2,5) halkada gerçek açısıyla: 360 × 0,025 = 9 derece.
// Oran her yıl değişir; proje metniyle (content/projeler/carbontrace.mdx) birlikte güncellenir.
const ARC = 2 * Math.PI * 46 * 0.025;

// Halka çizimle birlikte küçülür; sabit kalınlıkta kesik uzunluğu ekran pikseliyle ölçülür ve açı bozulurdu
const ring = { strokeWidth: 10, vectorEffect: "none" } as const;

/**
 * CarbonTrace'in maliyet kolu (lib/data/flows.ts): emisyon × karbon fiyatı × o yılın oranı, sonunda PDF rapor.
 * Mevzuat yardımcısı kolu çizilmez. Kare sayısı temsilîdir, gerçek veri göstermez.
 */
export function CarbonTraceDrawing() {
  return (
    <svg {...svg}>
      {/* Emisyon kalemleri */}
      <g data-adim="1" stroke="var(--color-accent)">
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={i}
            x={34 + (i % 4) * 30}
            y={MID - 57 + Math.floor(i / 4) * 30}
            width="24"
            height="24"
            fill="var(--color-accent)"
            fillOpacity="0.14"
          />
        ))}
      </g>
      {/* Çarpı ve karbon fiyatı */}
      <path data-adim="2" d={`M162 ${MID - 7}l14 14m0-14l-14 14`} stroke="var(--color-field)" className={bold} />
      <circle data-adim="2" cx="236" cy={MID} r="46" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path data-adim="2" d={`M251 ${MID - 14}a20 20 0 1 0 0 28M211 ${MID - 5}h28M211 ${MID + 5}h24`} stroke="var(--color-fg)" className={bold} />
      {/* Çarpı ve o yılın oranı */}
      <path data-adim="2" d={`M297 ${MID - 7}l14 14m0-14l-14 14`} stroke="var(--color-field)" className={bold} />
      <circle data-adim="2" cx="376" cy={MID} r="46" stroke="var(--color-field)" strokeOpacity="0.45" style={ring} />
      <circle
        data-adim="2"
        cx="376"
        cy={MID}
        r="46"
        stroke="var(--color-accent)"
        strokeLinecap="butt"
        strokeDasharray={`${ARC} 400`}
        transform={`rotate(-90 376 ${MID})`}
        style={ring}
      />
      <path data-adim="3 ciz" d={`M440 ${MID}h32M466 ${MID - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* PDF rapor */}
      <path data-adim="3" d={`M488 ${MID - 78}h82l30 30v126h-112z`} stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path data-adim="3" d={`M570 ${MID - 78}v30h30`} stroke="var(--color-accent)" />
      <g data-adim="4" stroke="var(--color-field)" className={bold}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M506 ${MID - 28 + i * 21}h${[74, 60, 70, 42][i]}`} />
        ))}
      </g>
    </svg>
  );
}
