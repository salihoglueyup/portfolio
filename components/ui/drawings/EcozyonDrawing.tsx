import { bold, svg } from "./style";

const TOP = 104; // yayın öncesi
const BOTTOM = 232; // ziyaretçi formu

/**
 * Ecozyon Tech (lib/data/flows.ts): üstte sayfalar yayından önce HTML'e çevrilir, altta form sunucuda doğrulanır.
 * İki kol birbirine bağlı değildir. Kesikli ok: kayıt ve e-posta yalnızca yapılandırılmışsa çalışır.
 */
export function EcozyonDrawing() {
  return (
    <svg {...svg}>
      {/* React sayfaları: iki dil */}
      <g data-adim="1" stroke="var(--color-field)" fill="var(--color-bg)">
        <rect x="74" y={TOP - 50} width="104" height="76" />
        <rect x="60" y={TOP - 38} width="104" height="76" />
        <path d={`M60 ${TOP - 22}h104`} />
      </g>
      <g data-adim="1" stroke="var(--color-field)" className={bold}>
        <path d={`M74 ${TOP - 6}h54M74 ${TOP + 8}h74M74 ${TOP + 22}h42`} />
      </g>
      <path data-adim="2 ciz" d={`M190 ${TOP}h44M228 ${TOP - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* Ön üretim */}
      <rect data-adim="3" x="248" y={TOP - 34} width="100" height="68" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity="0.14" />
      <path data-adim="3" d={`M282 ${TOP - 11}l-11 11 11 11M314 ${TOP - 11}l11 11-11 11M303 ${TOP - 15}l-10 30`} stroke="var(--color-fg)" className={bold} />
      <path data-adim="4 ciz" d={`M360 ${TOP}h44M398 ${TOP - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* Her adres için bir HTML dosyası */}
      <g data-adim="5" stroke="var(--color-accent)" fill="var(--color-bg)">
        {[2, 1, 0].map((i) => (
          <path key={i} d={`M${420 + i * 24} ${TOP - 34 - i * 8}h46l16 16v60h-62z`} />
        ))}
      </g>
      <g data-adim="5" stroke="var(--color-field)" className={bold}>
        <path d={`M431 ${TOP - 6}h36M431 ${TOP + 8}h40M431 ${TOP + 22}h24`} />
      </g>
      {/* Form: iki alan ve gönder düğmesi */}
      <rect data-adim="1" x="60" y={BOTTOM - 40} width="104" height="80" stroke="var(--color-field)" fill="var(--color-bg)" />
      <g data-adim="1" stroke="var(--color-field)">
        <rect x="72" y={BOTTOM - 29} width="80" height="14" />
        <rect x="72" y={BOTTOM - 8} width="80" height="14" />
      </g>
      <rect data-adim="1" x="72" y={BOTTOM + 15} width="36" height="14" fill="var(--color-accent)" />
      <path data-adim="2 ciz" d={`M176 ${BOTTOM}h58M228 ${BOTTOM - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* Sunucuda doğrulama */}
      <rect data-adim="3" x="248" y={BOTTOM - 34} width="100" height="68" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity="0.14" />
      <path data-adim="3" d={`M284 ${BOTTOM + 1}l10 10 19-22`} stroke="var(--color-fg)" className={bold} />
      <path data-adim="4" d={`M360 ${BOTTOM}h38`} stroke="var(--color-field)" strokeDasharray="4 5" />
      <path data-adim="4" d={`M398 ${BOTTOM - 6}l7 6-7 6`} stroke="var(--color-field)" />
      {/* Kayıt ve e-posta */}
      <g data-adim="5" stroke="var(--color-accent)" fill="var(--color-bg)">
        <path d={`M420 ${BOTTOM - 16}v32c0 9 44 9 44 0v-32`} />
        <ellipse cx="442" cy={BOTTOM - 16} rx="22" ry="7" />
        <path d={`M480 ${BOTTOM - 18}h50v36h-50zM480 ${BOTTOM - 18}l25 20 25-20`} />
      </g>
    </svg>
  );
}
