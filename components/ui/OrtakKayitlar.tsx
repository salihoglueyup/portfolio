const CELL = 18;
const COUNT = 11;
const x = (i: number) => 10 + i * CELL;

/**
 * Öne çıkan yazının şekli (content/yazilar/cyberguard-olcum-hatasi.mdx): 10 kayıtlık iki komşu pencere 9 kaydı
 * paylaşır; biri eğitime, öteki teste düşünce ortak kayıtlar iki tarafta da görülür. Yazıda anlatıldığı için gizlidir.
 */
export function OrtakKayitlar({ names }: { names: readonly string[] }) {
  return (
    <svg viewBox="0 0 218 124" aria-hidden="true" fill="none" className="grafik hidden w-[13.625rem] md:block">
      <text x={x(0)} y="14" className="fill-accent font-mono text-[12px]">
        {names[0]}
      </text>
      <path d={`M${x(0)} 32v-8H${x(10)}v8`} className="stroke-accent" />
      <text x={x(COUNT)} y="120" textAnchor="end" className="fill-fg font-mono text-[12px]">
        {names[1]}
      </text>
      <path d={`M${x(1)} 90v8H${x(COUNT)}v-8`} className="stroke-fg" />
      {Array.from({ length: COUNT }, (_, i) => {
        const shared = i > 0 && i < COUNT - 1;
        return (
          <g key={i}>
            <rect x={x(i) + 2} y="40" width={CELL - 4} height="42" className={`stroke-field ${shared ? "fill-accent/25" : "fill-bg"}`} />
            <path d={`M${x(i) + 6} 50h${CELL - 12}M${x(i) + 6} 57h${CELL - 14}M${x(i) + 6} 64h${CELL - 12}`} className="stroke-field" />
          </g>
        );
      })}
    </svg>
  );
}
