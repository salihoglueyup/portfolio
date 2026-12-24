import { createElement } from "react";
import { drawings } from "./index";

// Paylaşım görsellerindeki çizim. Görsel üretici CSS değişkenlerini ve sınıfları bilmez;
// hepsi burada düz SVG özelliğine çevrilir. lib/cizimler.test.ts bu çeviriyi ve paleti denetler.

/** app/globals.css'teki koyu palet */
export const DARK: Record<string, string> = { bg: "#0e1a44", line: "#31427f", fg: "#f7f9ff", accent: "#ffcf82", field: "#7f92d6", muted: "#c0cbf1" };

/** Çizim ortalansın diye görünen alanın sol kenarı (genişlik 608) */
export const LEFT: Record<string, number> = { "universite-bilgi-sistemi": -67, "cyberguard-ai": -34, univercity: 12, carbontrace: 14, portfolyo: 16 };

export async function shareSvg(slug: string) {
  const Drawing = drawings[slug];
  if (!Drawing) return undefined;
  const { renderToStaticMarkup } = await import("react-dom/server");
  return renderToStaticMarkup(createElement(Drawing))
    .replaceAll('class="kalin"', 'stroke-width="4"')
    .replace('class="ince"', 'stroke-width="3"')
    .replace(/var\(--color-(\w+)\)/g, (_, key: string) => DARK[key])
    .replace('viewBox="0 0 640 360"', `viewBox="${LEFT[slug]} -5 608 342"`)
    .replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"');
}
