import type { Locale } from "@/lib/i18n";
import { BASE, bold, label, name, step, svg } from "./style";

const text = {
  tr: { window: "10 kayıt", conv: "evrişim", convShort: "evrişim", normal: "normal", attack: "saldırı" },
  en: { window: "10 records", conv: "convolution", convShort: "conv.", normal: "normal", attack: "attack" },
};

const ROWS = 14;
const FIRST = 2; // pencerenin başladığı satır
const row = (i: number) => 38 + i * 19;
const TOP = row(FIRST) - 9.5;
const BOTTOM = row(FIRST + 9) + 9.5;
const cell = (i: number) => TOP + 19 + i * 38;
const MID = (TOP + BOTTOM) / 2;

/**
 * CyberGuard AI akışının özeti (lib/data/flows.ts; ölçekleme adımı çizilmez). Katmanlar depodaki
 * scripts/training/train_paper_model.py ile aynıdır: 10 kayıtlık pencere, 5 kayda bakan evrişim,
 * ikişerli havuzlama ve kalan 5 adımı okuyan LSTM. Gerçek kayıt ya da ölçüm sonucu göstermez.
 */
export function CyberGuardDrawing({ locale }: { locale: Locale }) {
  const t = text[locale];
  return (
    <svg {...svg}>
      <g {...step(0)}>
      {/* Kayıtlar: her satır bir kayıt, her çizgi bir özellik */}
      <g stroke="var(--color-field)" className={bold}>
        {Array.from({ length: ROWS }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => {
            const inside = r >= FIRST && r < FIRST + 10;
            return <path key={`${r}-${c}`} d={`M${78 + c * 25} ${row(r)}h${7 + ((r * 7 + c * 5) % 4) * 4}`} strokeOpacity={inside ? 1 : 0.6} />;
          }),
        )}
      </g>
      {/* Pencere birer kayıt kayar; kesikli çerçeve bir sonraki penceredir */}
      <rect x="73" y={TOP + 19} width="140" height={BOTTOM - TOP} rx="4" stroke="var(--color-accent)" strokeOpacity="0.6" strokeDasharray="3 6" />
      <rect x="66" y={TOP} width="140" height={BOTTOM - TOP} rx="4" stroke="var(--color-accent)" />
      <path d={`M48 ${TOP}v${BOTTOM - TOP}M42 ${TOP}h12M42 ${BOTTOM}h12`} stroke="var(--color-field)" />
      </g>
      <g {...step(1)}>
      {/* Süzgeç bir seferde komşu 5 kayda bakar */}
      <rect x="71" y={TOP + 3} width="130" height="89" rx="3" fill="var(--color-accent)" fillOpacity="0.14" />
      <path d={`M201 ${TOP + 3}L262 ${cell(1)}M201 ${TOP + 92}L262 ${cell(1)}`} stroke="var(--color-field)" />
      <g stroke="var(--color-accent)" fill="var(--color-bg)">
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${262 + i * 16} ${TOP + 14}l22 -14v${BOTTOM - TOP - 14}l-22 14z`} />
        ))}
      </g>
      </g>
      <g {...step(2)}>
      {/* LSTM: havuzlamadan sonra kalan 5 adım; durum yukarıdan aşağı taşınır */}
      <path d={Array.from({ length: 5 }, (_, i) => `M316 ${cell(i)}H386`).join("")} stroke="var(--color-field)" />
      <path d={`M394 ${cell(0)}V${cell(4)}`} stroke="var(--color-accent)" className={bold} />
      <g stroke="var(--color-accent)" fill="var(--color-bg)" className={bold}>
        {Array.from({ length: 5 }, (_, i) => (
          <circle key={i} cx="394" cy={cell(i)} r="8" fill={i === 4 ? "var(--color-accent)" : undefined} />
        ))}
      </g>
      </g>
      <g {...step(3)}>
      {/* İki olası sonuç; hiçbiri seçilmiş gibi durmaz */}
      <g stroke="var(--color-accent)">
        <path d={`M402 ${cell(4)}H412C436 ${cell(4)} 418 ${MID} 442 ${MID}C464 ${MID} 458 ${MID - 54} 480 ${MID - 54}M442 ${MID}C464 ${MID} 458 ${MID + 54} 480 ${MID + 54}`} />
        <circle cx="489" cy={MID - 54} r="8" />
        <circle cx="489" cy={MID + 54} r="8" />
      </g>
      <g className={name}>
        <text x="508" y={MID - 46}>{t.normal}</text>
        <text x="508" y={MID + 62}>{t.attack}</text>
      </g>
      </g>
      <g textAnchor="middle" className={label}>
        <text x="136" y={BASE}>{t.window}</text>
        <text x="284" y={BASE} className="@md:hidden">{t.convShort}</text>
        <text x="284" y={BASE} className="hidden @md:block">{t.conv}</text>
        <text x="394" y={BASE}>LSTM</text>
      </g>
    </svg>
  );
}
