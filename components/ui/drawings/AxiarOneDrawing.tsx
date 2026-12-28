import { bold, svg } from "./style";

const MID = 168;
const y = (i: number) => MID + (i - 2) * 48;
// Modüller sırayla (lib/data/flows.ts: hubs): müşteri (rehber defteri), stok (kutu), finans (çubuklar), insan kaynakları (kart), proje (sütunlar)
const marks = [
  `M86 ${y(0) - 10}h17v20h-17zM83 ${y(0) - 5}h6M83 ${y(0)}h6M83 ${y(0) + 5}h6M93 ${y(0) - 4}h6M93 ${y(0) + 1}h6`,
  `M94 ${y(1) - 9}l10 5v9l-10 5-10-5v-9zM84 ${y(1) - 4}l10 5 10-5M94 ${y(1) + 1}v9`,
  `M85 ${y(2) + 8}v-7M91 ${y(2) + 8}v-12M97 ${y(2) + 8}v-9M103 ${y(2) + 8}v-16`,
  `M84 ${y(3) - 8}h20v16h-20zM88 ${y(3) - 3}h5v6h-5zM97 ${y(3) - 2}h4M97 ${y(3) + 2}h4`,
  `M83 ${y(4) - 8}h5v15h-5zM92 ${y(4) - 8}h5v9h-5zM101 ${y(4) - 8}h5v12h-5z`,
];

/** Axiar One (lib/data/flows.ts: hubs): beş modül tek uygulamada birleşir; uygulama veritabanına ve n8n akışlarına bağlanır. */
export function AxiarOneDrawing() {
  return (
    <svg {...svg}>
      {/* Modüller */}
      <g data-adim="1" stroke="var(--color-field)" fill="var(--color-bg)">
        {marks.map((mark, i) => (
          <g key={i}>
            <rect x="60" y={y(i) - 17} width="68" height="34" />
            <path d={mark} />
          </g>
        ))}
      </g>
      {/* Beş kol tek gövdede birleşir */}
      <path data-adim="2" d={`${marks.map((_, i) => `M128 ${y(i)}H182`).join("")}M182 ${y(0)}V${y(4)}`} stroke="var(--color-field)" />
      <path data-adim="3 ciz" d={`M182 ${MID}h48M224 ${MID - 6}l7 6-7 6`} stroke="var(--color-accent)" />
      {/* Tek uygulama: beş bölümlü tek pencere */}
      <rect data-adim="3" x="238" y={MID - 62} width="136" height="124" stroke="var(--color-accent)" fill="var(--color-bg)" />
      <rect data-adim="3" x="238" y={MID - 42} width="34" height="104" fill="var(--color-accent)" fillOpacity="0.14" />
      <path data-adim="3" d={`M238 ${MID - 42}h136M272 ${MID - 42}v104`} stroke="var(--color-accent)" />
      <g data-adim="3" stroke="var(--color-accent)" className={bold}>
        {marks.map((_, i) => (
          <path key={i} d={`M247 ${MID - 27 + i * 18}h16`} />
        ))}
      </g>
      <g data-adim="3" stroke="var(--color-field)" className={bold}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M288 ${MID - 23 + i * 21}h${[68, 52, 62, 38][i]}`} />
        ))}
      </g>
      {/* Veritabanı ve n8n akışı */}
      <path data-adim="4 ciz" d={`M374 ${MID}h38M412 ${y(1)}V${y(3)}M412 ${y(1)}h40M412 ${y(3)}h40`} stroke="var(--color-field)" />
      <g data-adim="4" stroke="var(--color-accent)" fill="var(--color-bg)">
        <path d={`M458 ${y(1) - 16}v32c0 9 44 9 44 0v-32`} />
        <ellipse cx="480" cy={y(1) - 16} rx="22" ry="7" />
      </g>
      <path data-adim="4" d={`M470 ${y(3)}h28M498 ${y(3)}l14 -14M498 ${y(3)}l14 14`} stroke="var(--color-accent)" />
      <g data-adim="4" stroke="var(--color-accent)" fill="var(--color-bg)">
        <rect x="456" y={y(3) - 7} width="14" height="14" />
        <rect x="484" y={y(3) - 7} width="14" height="14" />
        <rect x="508" y={y(3) - 23} width="14" height="14" />
        <rect x="508" y={y(3) + 9} width="14" height="14" />
      </g>
    </svg>
  );
}
