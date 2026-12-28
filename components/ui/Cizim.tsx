import { SutunGenisligi } from "@/components/ui/SutunGenisligi";
import { angle, guides, letters } from "@/lib/cizim";

const text = "fill-muted font-mono text-[20px] sm:text-[12px]";
const arrows = { markerStart: "url(#cizim-ok)", markerEnd: "url(#cizim-ok)" };

/** Girişteki teknik çizim: eşölçülü EZS harfleri, yardımcı çizgiler ve sütunun gerçek genişliğini yazan ölçü. Oturumda bir kez çizilir (lib/theme.ts, app/globals.css). */
export function Cizim({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 768 424" role="img" aria-label={label} fill="none" className="cizim block w-full print:hidden">
      <defs>
        <pattern id="cizim-tarama" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" className="stroke-hatch" strokeWidth="2.4" />
        </pattern>
        <marker id="cizim-ok" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 1.5L10 5L0 8.5Z" className="fill-edge" />
        </marker>
      </defs>
      <g className="stroke-line" strokeDasharray="4 4">
        {guides.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {letters.map(({ top, sides }, i) => (
        // Arkadaki harf önce çizilir ama okuma sırasıyla belirir: E, Z, S
        <g key={top} className={`cizim-harf cizim-harf-${letters.length - i}`}>
          <path d={sides.join("")} className="fill-bg stroke-edge" />
          <polygon points={top} className="fill-bg" />
          <polygon points={top} fill="url(#cizim-tarama)" className="cizim-tarama stroke-field" strokeWidth="1.1" />
        </g>
      ))}
      <path d="M0 22H768" className="cizim-olcu stroke-edge" {...arrows} />
      <rect x="352" y="8" width="64" height="28" className="fill-bg" />
      <text x="384" y="26.5" textAnchor="middle" className={text}>
        <SutunGenisligi />
      </text>
      <path d={angle.arm} className="stroke-line" />
      <path d={angle.arc} className="stroke-edge" {...arrows} />
      <text x={angle.x} y={angle.y} className={text}>
        30°
      </text>
    </svg>
  );
}

const face = "fill-bg";

/** Kız Kulesi: fotoğraf gelene kadar adın yanında durur */
export function Kule({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 160 160" role="img" aria-label={label} fill="none" strokeWidth="1.1" strokeLinejoin="round" className="block w-full stroke-fg">
      <clipPath id="kule-daire">
        <circle cx="80" cy="80" r="79" />
      </clipPath>
      <circle cx="80" cy="80" r="79" className={face} />
      <g clipPath="url(#kule-daire)">
        <rect y="119" width="160" height="41" fill="url(#cizim-tarama)" stroke="none" />
        <path d="M0 119H160" />
        <path
          className={face}
          d="M30 119L36 109H126L132 119ZM42 109V92H72V109ZM42 92L46 86H72V92ZM100 109V97H120V109ZM70 109V62H100V109ZM66 62V56H104V62ZM73 56V42H97V56ZM70 42C74 33 81 33 82 25H88C89 33 96 33 100 42ZM82 25V19H88V25Z"
        />
        <path d="M85 19V6M85 7L96 10.5L85 14M78 50V56M85 48V56M92 50V56M77 71V79M85 71V79M93 71V79M85 109V98A4 4 0 0 1 93 98V109M49 97V103M57 97V103M65 97V103M106 101V105M114 101V105M70 87H100" />
        <path d="M14 130H44M58 137H98M112 129H146M30 146H62M84 149H124" className="stroke-muted" />
      </g>
    </svg>
  );
}
