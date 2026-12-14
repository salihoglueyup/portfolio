// Notion'dan gelen Markdown'ı sitenin MDX biçimine çevirir. Saf fonksiyonlar; birim testi var.

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const GUN = /^\d{4}-\d{2}-\d{2}$/;
const ETIKETLER = ["AI", "Otomasyon", "Web", "Güvenlik"];

/**
 * MDX'te { } ifade olarak çalıştırılır ve < bileşen başlatır. Notion metni build sırasında kod
 * olarak çalışmasın diye kod blokları ve satır içi kod dışında bunlar kaçışlanır.
 * Notion'a özgü etiketler (<callout>, <page> ...) atılır, içlerindeki metin kalır.
 * Görseller atılır (Notion bağlantıları bir saat sonra geçersiz olur); yerine açıklaması kalır.
 */
export function guvenliMdx(markdown) {
  const uyarilar = [];
  const parcalar = markdown.replace(/\r/g, "").split(/(^```[\s\S]*?^```)/m);
  const govde = parcalar
    .map((parca, i) => {
      if (i % 2 === 1) return parca; // kod bloğu olduğu gibi
      return parca
        .split(/(`[^`\n]*`)/g)
        .map((kisim, j) => {
          if (j % 2 === 1) return kisim; // satır içi kod
          return kisim
            .replace(/!\[([^\]]*)\]\([^)]*\)/g, (_, alt) => {
              uyarilar.push("Görsel atıldı; görseli public/ altına ekleyip elle bağlayın.");
              return alt ? `*${alt}*` : "";
            })
            .replace(/<\/?[a-z][\w-]*(?:\s[^>]*)?\/?>/gi, "")
            .replace(/\{color="[^"]*"\}/g, "")
            .replace(/[{}]/g, (c) => `\\${c}`)
            .replace(/</g, "&lt;");
        })
        .join("");
    })
    .join("")
    .replace(/^# .*\n+/, "") // başlık ön bilgide; gövdedeki ilk H1 atılır
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { govde, uyarilar: [...new Set(uyarilar)] };
}

const tirnak = (s) => JSON.stringify(s);

/** Ön bilgi doğrulanır; hatalı satır PR'a girmez, nedeni döner. */
export function yaziDosyasi({ baslik, slug, ozet, tarih, proje, etiketler = /** @type {string[]} */ ([]), markdown }) {
  const hatalar = [];
  if (!baslik) hatalar.push("Başlık boş");
  if (!SLUG.test(slug)) hatalar.push(`Slug geçersiz: "${slug}" (küçük harf, rakam ve tire)`);
  if (!ozet) hatalar.push("Özet boş");
  if (ozet.length > 160) hatalar.push(`Özet 160 karakteri geçiyor (${ozet.length})`);
  if (!GUN.test(tarih)) hatalar.push("Tarih boş veya geçersiz");
  if (!etiketler.length || etiketler.some((e) => !ETIKETLER.includes(e)))
    hatalar.push(`Etiketler boş veya geçersiz (${ETIKETLER.join(", ")})`);
  if (hatalar.length) return { hatalar };

  const { govde, uyarilar } = guvenliMdx(markdown);
  if (govde.length < 200) hatalar.push("Metin çok kısa (200 karakterden az)");
  if (hatalar.length) return { hatalar };

  const onBilgi = [
    "---",
    `title: ${tirnak(baslik)}`,
    `summary: ${tirnak(ozet)}`,
    `tags: [${etiketler.map(tirnak).join(", ")}]`,
    `date: ${tirnak(tarih)}`,
    ...(proje ? [`project: ${tirnak(proje)}`] : []),
    "---",
  ].join("\n");
  return { icerik: `${onBilgi}\n\n${govde}\n`, uyarilar };
}
