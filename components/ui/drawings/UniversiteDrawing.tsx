import { BASE, bold, label, step, svg } from "./style";

const services = ["MongoDB", "Redis", "RabbitMQ", "MeiliSearch"];
const y = (i: number) => 64 + i * 68;
// Kutu içi işaretler: önbellek (şimşek), kuyruk (sıra), arama (büyüteç)
const marks = ["", `M419 ${y(1) - 9}l-8 10h6l-2 8 8-10h-6z`, `M409 ${y(2) - 6}h16M409 ${y(2)}h16M409 ${y(2) + 6}h16`, `M410 ${y(3) - 2}a5 5 0 1 0 10 0a5 5 0 1 0-10 0M419 ${y(3) + 2}l6 6`];
const MID = 166;

/**
 * Üniversite Bilgi Sistemi (lib/data/flows.ts): arayüz API ile konuşur, veri MongoDB'dedir; önbellek, kuyruk
 * ve arama API'ye ayrı ayrı bağlıdır, birbirini izlemez. Kesikli çizgi Socket.io ile açık kalan anlık bağlantıdır.
 */
export function UniversiteDrawing() {
  return (
    <svg {...svg}>
      <g {...step(0)}>
      {/* Arayüz */}
      <rect x="40" y={MID - 54} width="124" height="108" rx="7" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <path d={`M40 ${MID - 32}h124`} stroke="var(--color-accent)" />
      <g stroke="var(--color-field)" className={bold}>
        <path d={`M56 ${MID - 12}h44M56 ${MID + 8}h92M56 ${MID + 28}h70`} />
      </g>
      </g>
      <g {...step(1)}>
      {/* İstek ve anlık bağlantı */}
      <path d={`M164 ${MID - 14}h86M243 ${MID - 20}l7 6-7 6`} stroke="var(--color-accent)" />
      <path d={`M172 ${MID + 18}h70`} stroke="var(--color-field)" strokeDasharray="4 5" />
      <path d={`M175 ${MID + 12}l-7 6 7 6M243 ${MID + 12}l7 6-7 6`} stroke="var(--color-field)" />
      <text x="209" y={MID + 44} textAnchor="middle" className="hidden fill-muted font-sans text-[15px] @md:block">
        Socket.io
      </text>
      {/* API: kimlik ve yetki kontrolü burada yapılır (giriş ve belge doğrulama adresleri hariç) */}
      <rect x="254" y="46" width="92" height="240" rx="7" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity="0.12" className={bold} />
      <path d={`M288 ${MID - 4}v-10a12 12 0 0 1 24 0v10`} stroke="var(--color-fg)" className={bold} />
      <rect x="280" y={MID - 4} width="40" height="30" rx="5" stroke="var(--color-fg)" className={bold} />
      </g>
      <g {...step(2)}>
      {/* Servisler API'ye ayrı ayrı bağlanır */}
      {services.map((service, i) => (
        <g key={service}>
          <path d={`M346 ${y(i)}h52`} stroke="var(--color-field)" />
          {i === 0 ? (
            <g stroke="var(--color-accent)" fill="var(--color-bg)">
              <path d={`M400 ${y(0) - 13}v26c0 8 34 8 34 0v-26`} />
              <ellipse cx="417" cy={y(0) - 13} rx="17" ry="6" />
            </g>
          ) : (
            <g stroke="var(--color-field)">
              <rect x="402" y={y(i) - 15} width="30" height="30" rx="6" fill="var(--color-bg)" />
              <path d={marks[i]} />
            </g>
          )}
          <text x="450" y={y(i) + 8} className="fill-fg font-sans text-[29px] @2xs:text-[26px] @md:text-[20px]">
            {service}
          </text>
        </g>
      ))}
      </g>
      <g textAnchor="middle" className={label}>
        <text x="102" y={BASE}>React</text>
        <text x="300" y={BASE}>Express API</text>
      </g>
    </svg>
  );
}
