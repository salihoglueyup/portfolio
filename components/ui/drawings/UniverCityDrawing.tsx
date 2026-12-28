import { bold, svg } from "./style";

const CENTER = { x: 300, y: 168 };
const QUESTION = { x: 322, y: 146 };

// Parçaların vektör uzayındaki yeri temsilîdir; en yakın beşi gerçekten uzaklığa göre seçilir.
const points = Array.from({ length: 46 }, (_, i) => {
  // Altın açı noktaları eşit yayar; küçük sapmalar düzeni bozar ki desen gibi durmasın
  const angle = i * 2.39996 + ((i * 7) % 5) * 0.07;
  const radius = Math.sqrt((i + 0.5) / 46) * 98 + ((i * 5) % 7) - 3;
  return { x: Math.round(CENTER.x + Math.cos(angle) * radius), y: Math.round(CENTER.y + Math.sin(angle) * radius) };
})
  .map((p) => ({ ...p, distance: Math.hypot(p.x - QUESTION.x, p.y - QUESTION.y) }))
  // Sorunun ve yukarıdan inen çizginin üstüne binen noktalar atlanır
  .filter((p) => p.distance > 18 && !(Math.abs(p.x - QUESTION.x) < 12 && p.y < QUESTION.y))
  .sort((a, b) => a.distance - b.distance);
const closest = points.slice(0, 5);
const others = points.slice(5);

/**
 * UniverCity akışının özeti (lib/data/flows.ts): kayıtlar parçalanıp vektöre çevrilir, soruya en yakın
 * 5 parça bulunur, yanıt yalnızca onlardan yazılır. Depodaki config.py ile aynı: TOP_K_DOCUMENTS = 5.
 */
export function UniverCityDrawing() {
  return (
    <svg {...svg}>
      {/* Kayıtlar */}
      <g data-adim="1" stroke="var(--color-field)" fill="var(--color-bg)">
        {[2, 1, 0].map((i) => (
          <rect key={i} x={46 + i * 11} y={112 - i * 11} width="76" height="104" />
        ))}
      </g>
      <g data-adim="1" stroke="var(--color-field)" className={bold}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M60 ${132 + i * 16}h${[46, 34, 42, 28, 38][i]}`} />
        ))}
      </g>
      <path data-adim="2 ciz" d="M152 164h32M178 158l7 6-7 6" stroke="var(--color-accent)" />
      {/* Vektör uzayı */}
      <g data-adim="2" fill="var(--color-field)">
        {others.map((p) => (
          <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="3.5" />
        ))}
      </g>
      <g data-adim="4" stroke="var(--color-accent)">
        {closest.map((p) => (
          <path key={`${p.x}-${p.y}`} d={`M${QUESTION.x} ${QUESTION.y}L${p.x} ${p.y}`} />
        ))}
      </g>
      <g data-adim="4" fill="var(--color-accent)">
        {closest.map((p) => (
          <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="6" />
        ))}
      </g>
      {/* Soru yukarıdan gelir */}
      <path data-adim="3 in" d={`M${QUESTION.x} 56V${QUESTION.y - 10}`} stroke="var(--color-fg)" strokeDasharray="3 6" />
      <circle data-adim="3 dus" cx={QUESTION.x} cy={QUESTION.y} r="7" fill="var(--color-fg)" />
      <path data-adim="5 ciz" d="M414 164h32M440 158l7 6-7 6" stroke="var(--color-accent)" />
      {/* Yanıt ve altındaki beş kaynak */}
      <rect data-adim="5" x="462" y="92" width="124" height="144" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <g data-adim="5" stroke="var(--color-field)" className={bold}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M480 ${116 + i * 17}h${[88, 74, 82, 48][i]}`} />
        ))}
      </g>
      <path data-adim="6" d="M462 192h124" stroke="var(--color-accent)" />
      <g data-adim="6" fill="var(--color-accent)">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={482 + i * 21} cy="214" r="6" />
        ))}
      </g>
    </svg>
  );
}
