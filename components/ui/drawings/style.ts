// Sistem çizimlerinin ortak dili: 640×360 alan, ince çizgi, altta ortak yazı çizgisi.
// Çizgi ve yazı, çizim küçüldükçe görece büyür; yoksa kartlarda kaybolur.
export const line = "[stroke-width:2.5] @md:[stroke-width:1.5]";
export const bold = "[stroke-width:3.5] @md:[stroke-width:2]";
/** Alttaki açıklamalar */
export const label = "fill-muted font-sans text-[32px] @2xs:text-[25px] @md:text-[17px]";
/** Çizimin içindeki adlar */
export const name = "fill-fg font-sans text-[34px] @2xs:text-[27px] @md:text-[20px]";
/** Alttaki açıklamaların ortak çizgisi */
export const BASE = 326;

export const svg = {
  viewBox: "0 0 640 360",
  className: `size-full ${line}`,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
