import { bold, svg } from "./style";

const MID = 168;

/**
 * Bu sitenin akışı (lib/data/flows.ts): içerik dosyaları, her gönderimde kontroller, yayın ve canlı izleme.
 * Sayılar temsilîdir; kontrol sayısı ya da sonuç göstermez.
 */
export function PortfolyoDrawing() {
  return (
    <svg {...svg}>
      {/* İçerik: iki dilde birer dosya */}
      <g stroke="var(--color-field)" fill="var(--color-bg)">
        {[1, 0].map((i) => (
          <path key={i} d={`M${44 + i * 14} ${MID - 62 + i * 12}h58l18 18v86h-76z`} />
        ))}
      </g>
      <g stroke="var(--color-field)" className={bold}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M56 ${MID - 26 + i * 16}h${[44, 32, 40, 26][i]}`} />
        ))}
      </g>
      <path d={`M150 ${MID}h30M174 ${MID - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* Kontroller: hepsi geçmeden yayın yok */}
      <rect x="194" y={MID - 64} width="104" height="128" rx="8" stroke="var(--color-accent)" fill="var(--color-bg)" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="218" cy={MID - 32 + i * 32} r="9" stroke="var(--color-accent)" />
          <path d={`M213 ${MID - 32 + i * 32}l4 4 7-8`} stroke="var(--color-accent)" className={bold} />
          <path d={`M238 ${MID - 32 + i * 32}h${[44, 36, 40][i]}`} stroke="var(--color-field)" className={bold} />
        </g>
      ))}
      <path d={`M310 ${MID}h30M334 ${MID - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* Yayın: tarayıcı penceresi */}
      <rect x="354" y={MID - 58} width="132" height="116" rx="7" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path d={`M354 ${MID - 38}h132`} stroke="var(--color-accent)" />
      <g fill="var(--color-accent)">
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={368 + i * 12} cy={MID - 48} r="3" />
        ))}
      </g>
      <g stroke="var(--color-field)" className={bold}>
        <path d={`M370 ${MID - 16}h62M370 ${MID + 4}h92M370 ${MID + 24}h76`} />
      </g>
      {/* İzleme: düzenli yoklama */}
      <path
        d={`M496 ${MID}h18l10 -28 14 56 12 -40 8 12h38`}
        stroke="var(--color-accent)"
        className={bold}
      />
    </svg>
  );
}
