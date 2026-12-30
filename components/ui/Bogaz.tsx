import { Tarama } from "@/components/ui/Cizim";
import { Vapur } from "@/components/ui/Vapur";

/** Su, köprünün döşemesi, ayakların tepesi; ayakların ve kıyının yeri */
const SU = 132;
const DOSEME = 96;
const TEPE = 20;
const SOL = 446;
const SAG = 684;
const KIYI = 342;
const ORTA = (SOL + SAG) / 2;

/** Ana kablo iki ayak arasında parabol çizer. Boğaz köprülerinde askı halatı yalnızca bu açıklıktadır, yan kablolar düz iner. */
const kablo = (x: number) => (86 - ((x - ORTA) / (SAG - ORTA)) ** 2 * (86 - TEPE)).toFixed(1);
const aski = Array.from({ length: 16 }, (_, i) => SOL + (i + 1) * 14);

/** Hakkımda'nın başındaki Boğaz: Kız Kulesi, vapur ve köprü. Vapur fareyi izler, martılar kanat çırpar. Süstür, ekran okuyucudan gizlidir. */
export function Bogaz() {
  return (
    <svg viewBox="0 0 768 160" aria-hidden="true" fill="none" strokeLinejoin="round" className="cizim bogaz block w-full print:hidden">
      <defs>
        <Tarama id="bogaz-tarama" />
      </defs>
      {/* Karşı yaka: döşemenin altında kalır */}
      <path d="M0 108C60 94 120 98 190 110S300 116 372 115S520 109 600 113S720 109 768 114" className="stroke-line" />
      <rect y={SU} width="768" height="28" fill="url(#bogaz-tarama)" />
      {/* Köprü: kıyı ayağı, yan açıklığın ayakları, kablolar, döşeme, iki kule */}
      <path d={aski.map((x) => `M${x} ${kablo(x)}V${DOSEME}`).join("")} className="stroke-edge" />
      <g className="fill-bg stroke-field">
        <path d={`M${KIYI + 34} ${DOSEME + 5}V${SU}M${KIYI + 68} ${DOSEME + 5}V${SU}M${SAG + 34} ${DOSEME + 5}V${SU}M${SAG + 68} ${DOSEME + 5}V${SU}`} />
        <path d={`M${KIYI} ${DOSEME}L${SOL} ${TEPE}${aski.map((x) => `L${x} ${kablo(x)}`).join("")}L${SAG} ${TEPE}L768 ${(TEPE + ((768 - SAG) / (SOL - KIYI)) * (DOSEME - TEPE)).toFixed(1)}`} fill="none" />
        <path d={`M768 ${DOSEME}H${KIYI}V${DOSEME + 5}H768`} />
        <path d={`M${KIYI - 34} ${SU}L${KIYI - 24} 118L${KIYI - 14} 113L${KIYI - 8} ${DOSEME}H${KIYI + 10}V${SU}Z`} />
        {[SOL, SAG].map((x) => (
          <path key={x} d={`M${x - 4} ${SU}V${TEPE - 4}H${x + 4}V${SU}Z`} />
        ))}
      </g>
      {/* Kız Kulesi: girişteki kulenin (Cizim.tsx) küçük boyda okunan sade hâli */}
      <g transform={`translate(38 ${SU - 119 * 0.72}) scale(0.72)`} className="fill-bg stroke-field">
        <path d="M30 119L36 109H126L132 119ZM42 109V92H70V109ZM42 92L46 86H70V92ZM100 109V97H120V109ZM70 109V62H100V109ZM66 62V56H104V62ZM73 56V42H97V56ZM70 42C74 33 81 33 82 25H88C89 33 96 33 100 42Z" />
        <path d="M85 19V6L96 10.5L85 15M80 109V100A5 5 0 0 1 90 100V109" fill="none" />
        <path d="M82 25V19H88V25Z" className="kule-fener" />
        <path d="M80 49V56M90 49V56M79 71V80M91 71V80M52 97V103M62 97V103M110 101V106" className="kule-pencere" />
      </g>
      {/* Kıyıdan önde, biraz aşağıda yüzer: kıyı ayağının önünden geçerken karaya çıkmış gibi durmasın */}
      <Vapur>
        <g transform="translate(-20 7)" className="fill-bg stroke-accent">
          <path d="M284 108V88" />
          <path d="M190 120H304L296 133H200ZM200 120V108H288L292 120M208 108V97H276V108" />
          <path d="M236 97L238 80H250L252 97ZM237 86H251M262 97V89H272V97" />
        </g>
        <path transform="translate(-20 7)" d={`${[...Array(10)].map((_, i) => `M${207 + i * 8} 114h4`).join("")}M214 102.5h4m4 0h4m4 0h4m22 0h4m4 0h4`} className="kule-pencere stroke-accent" />
      </Vapur>
      <path d="M142 140h28M188 151h60M384 143h34M520 144h58M44 147h40M640 147h30" className="stroke-edge" />
      {/* Martılar */}
      <g className="stroke-edge">
        {["M176 44q5 -5 9 0q4 -5 9 0", "M206 60q4 -4 7 0q3 -4 7 0", "M330 38q4 -4 7 0q3 -4 7 0"].map((d) => (
          <path key={d} d={d} className="marti" />
        ))}
      </g>
    </svg>
  );
}
