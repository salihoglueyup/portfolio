import { CanliCizim } from "@/components/ui/CanliCizim";

const CELL = 18;
const COUNT = 11;
const x = (i: number) => 10 + i * CELL;

/**
 * Öne çıkan yazının şekli (content/yazilar/cyberguard-olcum-hatasi.mdx): 10 kayıtlık iki komşu pencere 9 kaydı
 * paylaşır; biri eğitime, öteki teste düşünce ortak kayıtlar iki tarafta da görülür. Yazıda anlatıldığı için gizlidir.
 * Satıra gelince sırayla oynar: eğitim ayracı, test ayracı, sonra ikisine de düşen kayıtlar dolar. Yazılar yerinde durur.
 */
export function OrtakKayitlar({ names }: { names: readonly string[] }) {
  return (
    <CanliCizim className="hidden md:block">
    <svg viewBox="0 0 218 124" aria-hidden="true" fill="none" className="grafik block w-[13.625rem]">
      <text x={x(0)} y="14" className="fill-accent font-mono text-[12px]">
        {names[0]}
      </text>
      <path d={`M${x(0)} 32v-8H${x(10)}v8`} data-adim="1 ciz" className="stroke-accent" />
      <text x={x(COUNT)} y="120" textAnchor="end" className="fill-fg font-mono text-[12px]">
        {names[1]}
      </text>
      <path d={`M${x(1)} 90v8H${x(COUNT)}v-8`} data-adim="2 ciz" className="stroke-fg" />
      <path d={Array.from({ length: COUNT }, (_, i) => `M${x(i) + 2} 40h${CELL - 4}v42h-${CELL - 4}z`).join("")} className="fill-bg" />
      <path d={Array.from({ length: COUNT - 2 }, (_, i) => `M${x(i + 1) + 2} 40h${CELL - 4}v42h-${CELL - 4}z`).join("")} data-adim="3" className="fill-accent/25" />
      {Array.from({ length: COUNT }, (_, i) => (
        <g key={i} className="stroke-field">
          <rect x={x(i) + 2} y="40" width={CELL - 4} height="42" />
          <path d={`M${x(i) + 6} 50h${CELL - 12}M${x(i) + 6} 57h${CELL - 14}M${x(i) + 6} 64h${CELL - 12}`} />
        </g>
      ))}
    </svg>
    </CanliCizim>
  );
}
