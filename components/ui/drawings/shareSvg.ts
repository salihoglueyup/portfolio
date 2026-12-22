import { createElement } from "react";
import type { Locale } from "@/lib/i18n";
import { drawings } from "./index";

// Paylaşım görsellerindeki çizim. Görsel üretici CSS değişkenlerini, sınıfları ve SVG yazısını bilmez;
// hepsi burada düz SVG özelliğine çevrilir. lib/cizimler.test.ts bu çeviriyi ve paleti denetler.

/** app/globals.css'teki koyu palet */
export const DARK: Record<string, string> = { bg: "#030812", line: "#1b2a41", fg: "#f2f7fc", accent: "#a8ccf0", field: "#5f7796", muted: "#9db0c7" };

/** Yazılar çıkınca çizimin kalanı ortalansın diye görünen alanın sol kenarı (genişlik 608) */
export const LEFT: Record<string, number> = { "universite-bilgi-sistemi": -67, "cyberguard-ai": -34, univercity: 12, carbontrace: 14, portfolyo: 16 };

export async function shareSvg(locale: Locale, slug: string) {
  const Drawing = drawings[slug];
  if (!Drawing) return undefined;
  const { renderToStaticMarkup } = await import("react-dom/server");
  return renderToStaticMarkup(createElement(Drawing, { locale }))
    .replace(/<text[\s\S]*?<\/text>/g, "")
    .replace(/ data-adim="" style="--adim:\d+"/g, "")
    .replace(/class="([^"]*)"/g, (_, names: string) => (names.includes("stroke-width:3.5") ? 'stroke-width="4"' : names.includes("stroke-width:2.5") ? 'stroke-width="3"' : ""))
    .replace(/var\(--color-(\w+)\)/g, (_, key: string) => DARK[key])
    .replace('viewBox="0 0 640 360"', `viewBox="${LEFT[slug]} -5 608 342"`)
    .replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"');
}
