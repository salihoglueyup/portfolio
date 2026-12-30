import { OlcuImleci } from "@/components/ui/OlcuImleci";
import { SutunGenisligi } from "@/components/ui/SutunGenisligi";
import { angle, digits, guides, letters, type Letter, type Side } from "@/lib/cizim";

const text = "fill-muted font-mono text-[20px] sm:text-[12px]";
const arrows = { markerStart: "url(#cizim-ok)", markerEnd: "url(#cizim-ok)" };

export const Tarama = ({ id }: { id: string }) => (
  <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <path d="M0 0V7" className="stroke-hatch" strokeWidth="2.4" />
  </pattern>
);

const Kilavuz = () => (
  <g className="stroke-line" strokeDasharray="4 4">
    {guides.map((d) => (
      <path key={d} d={d} />
    ))}
  </g>
);

/** Yan yüz alt kenarından uzar: kenar düzleştirilir, dikey büyütülür, eğimi geri verilir (`--uzama`, app/globals.css) */
const uzayan = ({ foot: [x, y], slope }: Side) => {
  const [px, py, deg] = [x, y, slope].map((v) => v.toFixed(2));
  return { transform: `translate(${px}px, ${py}px) skewY(${deg}deg) scaleY(var(--uzama, 1)) skewY(calc(-1 * ${deg}deg)) translate(calc(-1 * ${px}px), calc(-1 * ${py}px))` };
};

/** Arkadaki harf önce çizilir ama girişte okuma sırasıyla belirir: E, Z, S */
const Harfler = ({ items, tarama }: { items: Letter[]; tarama: string }) =>
  items.map(({ top, sides }, i) => (
    <g key={top} className={`cizim-harf cizim-harf-${items.length - i}`}>
      <g className="cizim-yan fill-bg stroke-edge">
        {sides.map((side) => (
          <path key={side.d} d={side.d} style={uzayan(side)} />
        ))}
      </g>
      <path d={top} fillRule="evenodd" className="cizim-yuz fill-bg" />
      <path d={top} fillRule="evenodd" fill={`url(#${tarama})`} className="cizim-tarama stroke-field" strokeWidth="1.1" />
    </g>
  ));

/** Girişteki teknik çizim: eşölçülü EZS harfleri, yardımcı çizgiler ve sütunun gerçek genişliğini yazan ölçü. Oturumda bir kez çizilir (lib/theme.ts, app/globals.css), fare üstündeyken ölçü verir ve altındaki harf yükselir, basınca iner. */
export function Cizim({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 768 424" role="img" aria-label={label} fill="none" className="cizim block w-full cursor-crosshair print:hidden">
      <defs>
        <Tarama id="cizim-tarama" />
        <marker id="cizim-ok" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 1.5L10 5L0 8.5Z" className="fill-edge" />
        </marker>
      </defs>
      <Kilavuz />
      <Harfler items={letters} tarama="cizim-tarama" />
      <path d="M0 22H768" className="cizim-olcu stroke-edge" {...arrows} />
      <rect x="352" y="8" width="64" height="28" className="fill-bg" />
      <text x="384" y="26.5" textAnchor="middle" className={text}>
        <SutunGenisligi />
      </text>
      <g className="cizim-aci">
        <path d={angle.arm} className="stroke-line" />
        <path d={angle.arc} className="stroke-edge" {...arrows} />
        <text x={angle.x} y={angle.y} className={text}>
          30°
        </text>
      </g>
      <OlcuImleci />
    </svg>
  );
}

/** Bulunamayan sayfanın çizimi: girişteki harflerin diliyle 404 */
export function Cizim404() {
  return (
    <svg viewBox="0 24 768 400" role="img" aria-label="404" fill="none" className="cizim block w-full print:hidden">
      <defs>
        <Tarama id="cizim-tarama-404" />
      </defs>
      <Kilavuz />
      <Harfler items={digits} tarama="cizim-tarama-404" />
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
        <path d="M85 22L-10 -4V48ZM85 22L180 -4V48Z" stroke="none" className="kule-huzme" />
        <rect y="119" width="160" height="41" fill="url(#cizim-tarama)" stroke="none" />
        <path d="M0 119H160" />
        <path
          className={face}
          d="M30 119L36 109H126L132 119ZM42 109V92H72V109ZM42 92L46 86H72V92ZM100 109V97H120V109ZM70 109V62H100V109ZM66 62V56H104V62ZM73 56V42H97V56ZM70 42C74 33 81 33 82 25H88C89 33 96 33 100 42Z"
        />
        <path d="M85 19V6M85 7L96 10.5L85 14M85 109V98A4 4 0 0 1 93 98V109M70 87H100" />
        {/* Fener ve pencereler: koyu temada yanar (app/globals.css) */}
        <path d="M82 25V19H88V25Z" className={`kule-fener ${face}`} />
        <path d="M78 50V56M85 48V56M92 50V56M77 71V79M85 71V79M93 71V79M49 97V103M57 97V103M65 97V103M106 101V105M114 101V105" className="kule-pencere" />
        <path d="M14 130H44M58 137H98M112 129H146M30 146H62M84 149H124" className="stroke-muted" />
      </g>
    </svg>
  );
}
