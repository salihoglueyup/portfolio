import { createElement } from "react";
import { drawings } from "./index";

// Paylaşım görsellerindeki çizim. Görsel üretici CSS değişkenlerini ve sınıfları bilmez;
// hepsi burada düz SVG özelliğine çevrilir. lib/cizimler.test.ts bu çeviriyi ve paleti denetler.

/** app/globals.css'teki aydınlık palet */
export const PALET = { bg: "#f8f9fa", surface: "#eff2f4", line: "#e0e4e7", fg: "#20262b", muted: "#5a656e", accent: "#2d5480", field: "#7c8891", edge: "#9aa5ad" };

/** Çizim ortalansın diye görünen alanın sol kenarı (genişlik 608); proje sayfasındaki çizimi de Pafta.tsx buna göre ortalar */
export const LEFT: Record<string, number> = { "axiar-one": -13, "ecozyon-tech": -9, "universite-bilgi-sistemi": -67, "cyberguard-ai": -34, univercity: 12, carbontrace: 14, portfolyo: 16 };

export async function shareSvg(slug: string) {
  const Drawing = drawings[slug];
  if (!Drawing) return undefined;
  const { renderToStaticMarkup } = await import("react-dom/server");
  return renderToStaticMarkup(createElement(Drawing))
    .replace(/ data-adim="[^"]*"/g, "")
    .replaceAll('class="kalin"', 'stroke-width="4"')
    .replace('class="ince"', 'stroke-width="3"')
    .replace(/var\(--color-(\w+)\)/g, (_, key: string) => PALET[key as keyof typeof PALET])
    .replace('viewBox="0 0 640 360"', `viewBox="${LEFT[slug]} -5 608 342"`)
    .replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"');
}
