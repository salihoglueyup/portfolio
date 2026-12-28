// Sistem çizimlerinin ortak dili: 640×360 alan, iki kalınlıkta çizgi, yazı yok.
// Kalınlıklar paylaşım görseline göredir; sınıf adını shareSvg.ts düz SVG özelliğine çevirir.
//
// `data-adim="2 ciz"`: çizimin proje sayfasında kaçıncı adımda belirdiği (1–6) ve nasıl geldiği. `ciz` soldan sağa,
// `in` yukarıdan aşağı uzar, `dus` yukarıdan iner; yalnız sayı silikten koyuya döner. Sıra lib/data/flows.ts'e uyar,
// birbirini izlemeyen parçalar aynı adımdadır. Hareket app/globals.css'te; shareSvg.ts özniteliği atar.
export const bold = "kalin";

export const svg = {
  viewBox: "0 0 640 360",
  className: "ince",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
