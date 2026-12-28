import { bold, svg } from "./style";

const y = (i: number) => 64 + i * 68;
// Servisler sırayla: veritabanı (silindir), önbellek (şimşek), kuyruk (sıra), arama (büyüteç)
const marks = ["", `M419 ${y(1) - 9}l-8 10h6l-2 8 8-10h-6z`, `M409 ${y(2) - 6}h16M409 ${y(2)}h16M409 ${y(2) + 6}h16`, `M410 ${y(3) - 2}a5 5 0 1 0 10 0a5 5 0 1 0-10 0M419 ${y(3) + 2}l6 6`];
const MID = 166;

/**
 * Üniversite Bilgi Sistemi (lib/data/flows.ts): arayüz API ile konuşur, veri MongoDB'dedir; önbellek, kuyruk
 * ve arama API'ye ayrı ayrı bağlıdır, birbirini izlemez. Kesikli çizgi Socket.io ile açık kalan anlık bağlantıdır.
 */
export function UniversiteDrawing() {
  return (
    <svg {...svg}>
      {/* Arayüz */}
      <rect data-adim="1" x="40" y={MID - 54} width="124" height="108" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path data-adim="1" d={`M40 ${MID - 32}h124`} stroke="var(--color-accent)" />
      <g data-adim="1" stroke="var(--color-field)" className={bold}>
        <path d={`M56 ${MID - 12}h44M56 ${MID + 8}h92M56 ${MID + 28}h70`} />
      </g>
      {/* İstek ve anlık bağlantı */}
      <path data-adim="2 ciz" d={`M164 ${MID - 14}h86M243 ${MID - 20}l7 6-7 6`} stroke="var(--color-accent)" />
      <path data-adim="2" d={`M172 ${MID + 18}h70`} stroke="var(--color-field)" strokeDasharray="4 5" />
      <path data-adim="2" d={`M175 ${MID + 12}l-7 6 7 6M243 ${MID + 12}l7 6-7 6`} stroke="var(--color-field)" />
      {/* API: kimlik ve yetki kontrolü burada yapılır (giriş ve belge doğrulama adresleri hariç) */}
      <rect data-adim="3" x="254" y="46" width="92" height="240" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity="0.12" className={bold} />
      <path data-adim="3" d={`M288 ${MID - 4}v-10a12 12 0 0 1 24 0v10`} stroke="var(--color-fg)" className={bold} />
      <rect data-adim="3" x="280" y={MID - 4} width="40" height="30" stroke="var(--color-fg)" className={bold} />
      {/* Servisler API'ye ayrı ayrı bağlanır */}
      {marks.map((mark, i) => (
        <g key={i} data-adim="4">
          <path d={`M346 ${y(i)}h52`} stroke="var(--color-field)" />
          {i === 0 ? (
            <g stroke="var(--color-accent)" fill="var(--color-bg)">
              <path d={`M400 ${y(0) - 13}v26c0 8 34 8 34 0v-26`} />
              <ellipse cx="417" cy={y(0) - 13} rx="17" ry="6" />
            </g>
          ) : (
            <g stroke="var(--color-field)">
              <rect x="402" y={y(i) - 15} width="30" height="30" fill="var(--color-bg)" />
              <path d={mark} />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
