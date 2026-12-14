// Proje şemalarının (public/projeler/*/akis*.svg) açık tema sürümünü üretir: akis.acik.svg, akis.en.acik.svg.
// Renkler app/globals.css'teki açık paletle eşleşir. Şema değişince: node scripts/sema-acik.mjs
import fs from "node:fs";
import path from "node:path";

export const RENKLER = {
  "#030812": "#f6f8fb", // zemin
  "#0a1220": "#ffffff", // kutu
  "#2b4163": "#c3cfdf", // kutu çizgisi
  "#16314f": "#dbe8f6", // vurgulu kutu
  "#a8ccf0": "#1d5c96", // vurgu (ok, başlık)
  "#f2f7fc": "#0b1220", // ana yazı
  "#9db0c7": "#4a5a70", // ikincil yazı
};

export function acikSurum(svg) {
  const desen = new RegExp(Object.keys(RENKLER).join("|"), "gi");
  return svg.replace(desen, (renk) => RENKLER[renk.toLowerCase()]);
}

export function semalar(kok = "public/projeler") {
  return fs
    .readdirSync(kok)
    .flatMap((klasor) =>
      fs
        .readdirSync(path.join(kok, klasor))
        .filter((d) => /^akis(\.en)?\.svg$/.test(d))
        .map((d) => path.join(kok, klasor, d)),
    );
}

if (process.argv[1]?.endsWith("sema-acik.mjs")) {
  for (const dosya of semalar()) {
    const hedef = dosya.replace(/\.svg$/, ".acik.svg");
    fs.writeFileSync(hedef, acikSurum(fs.readFileSync(dosya, "utf8")));
    console.log(hedef);
  }
}
