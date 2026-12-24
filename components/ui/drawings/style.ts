// Sistem çizimlerinin ortak dili: 640×360 alan, iki kalınlıkta çizgi, yazı yok.
// Kalınlıklar paylaşım görseline göredir; sınıf adını shareSvg.ts düz SVG özelliğine çevirir.
export const bold = "kalin";

export const svg = {
  viewBox: "0 0 640 360",
  className: "ince",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
