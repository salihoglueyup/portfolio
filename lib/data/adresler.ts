// İngilizce sayfaların adresleri. Dosya adları (ve sitenin içindeki kimlikler) Türkçe kalır:
// Notion aktarımı ve proje bağlantıları bu adları kullanır. Burada yazmayan yazı veya proje
// İngilizce tarafta da Türkçe adıyla açılır. Bir adı değiştirirsen eski adres next.config.ts'teki
// yönlendirmeyle yenisine gider; aynı adı iki kez kullanma.

export const EN_POST_SLUGS: Record<string, string> = {
  "cyberguard-olcum-hatasi": "cyberguard-measurement-mistake",
  "kucuk-isletmede-otomasyon": "small-business-automation",
  "nextjs-iki-dilli-site": "nextjs-bilingual-site",
  "rag-belge-asistani": "rag-document-assistant",
  "web-guvenligi-temelleri": "web-security-basics",
  "yerelde-yapay-zeka-donanimi": "local-ai-hardware",
};

export const EN_PROJECT_SLUGS: Record<string, string> = {
  "universite-bilgi-sistemi": "university-information-system",
  portfolyo: "portfolio",
};

const reverse = (map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([id, en]) => [en, id]));
const POST_IDS = reverse(EN_POST_SLUGS);
const PROJECT_IDS = reverse(EN_PROJECT_SLUGS);

/** Kimlikten İngilizce adres parçası ve tersi */
export const enPostSlug = (id: string) => EN_POST_SLUGS[id] ?? id;
export const enProjectSlug = (id: string) => EN_PROJECT_SLUGS[id] ?? id;
export const postIdFromEn = (slug: string) => POST_IDS[slug] ?? slug;
export const projectIdFromEn = (slug: string) => PROJECT_IDS[slug] ?? slug;

/**
 * İngilizce sitenin içerikten üretilmeyen sayfaları. proxy.ts bunlar ve lib/generated/yollar.json
 * dışındaki /en adreslerine 404 verir; lib/pages.test.ts listenin eksik olmadığını denetler.
 */
export const EN_STATIC_PATHS = ["/en", "/en/projects", "/en/blog", "/en/about", "/en/resume", "/en/tools", "/en/services", "/en/rss.xml", "/en/llms.txt", "/en/llms-full.txt"];

/** Eski İngilizce adreslerden yenilerine kalıcı yönlendirmeler (Markdown sürümleri dahil) */
export const enRedirects = () =>
  [
    ...Object.entries(EN_POST_SLUGS).map(([id, en]) => [`/en/blog/${id}`, `/en/blog/${en}`]),
    ...Object.entries(EN_PROJECT_SLUGS).map(([id, en]) => [`/en/projects/${id}`, `/en/projects/${en}`]),
  ].flatMap(([from, to]) => [
    { source: from, destination: to, permanent: true },
    { source: `${from}.md`, destination: `${to}.md`, permanent: true },
  ]);
