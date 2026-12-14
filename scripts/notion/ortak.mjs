// Notion betiklerinin ortak parçaları (GitHub Actions'ta ve yerelde `node` ile çalışır).
export const NOTION_VERSION = "2026-03-11";

export function gerekli(...adlar) {
  const eksik = adlar.filter((ad) => !process.env[ad]);
  if (eksik.length) {
    console.log(`Atlandı: ${eksik.join(", ")} tanımlı değil.`);
    process.exit(0);
  }
}

export async function notion(method, yol, govde) {
  const res = await fetch(`https://api.notion.com/v1${yol}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: govde ? JSON.stringify(govde) : undefined,
  });
  const veri = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Notion ${method} ${yol}: ${res.status} ${veri.code ?? ""} ${veri.message ?? ""}`);
  return veri;
}

/** Sayfalı sorgunun tüm sonuçları */
export async function sorgula(dataSourceId, govde = {}) {
  const sonuc = [];
  let cursor;
  do {
    const sayfa = await notion("POST", `/data_sources/${dataSourceId}/query`, { ...govde, start_cursor: cursor, page_size: 100 });
    sonuc.push(...sayfa.results);
    cursor = sayfa.has_more ? sayfa.next_cursor : undefined;
  } while (cursor);
  return sonuc;
}

// Özellik değeri yazma ve okuma
export const yaz = {
  baslik: (metin) => ({ title: [{ text: { content: metin.slice(0, 2000) } }] }),
  metin: (metin) => ({ rich_text: metin ? [{ text: { content: metin.slice(0, 2000) } }] : [] }),
  secim: (ad) => ({ select: ad ? { name: ad } : null }),
  tarih: (gun) => ({ date: gun ? { start: gun } : null }),
  sayi: (n) => ({ number: n }),
  url: (u) => ({ url: u || null }),
  eposta: (e) => ({ email: e || null }),
  coklu: (adlar) => ({ multi_select: (adlar ?? []).map((name) => ({ name })) }),
};

export function oku(sayfa, ad) {
  const p = sayfa.properties?.[ad];
  if (!p) return "";
  switch (p.type) {
    case "title":
    case "rich_text":
      return p[p.type].map((t) => t.plain_text).join("").trim();
    case "select":
      return p.select?.name ?? "";
    case "date":
      return p.date?.start?.slice(0, 10) ?? "";
    case "url":
      return p.url ?? "";
    case "number":
      return p.number ?? null;
    case "multi_select":
      return p.multi_select.map((o) => o.name);
    default:
      return "";
  }
}

export const SITE = process.env.SITE ?? "https://salihoglueyup.vercel.app";
