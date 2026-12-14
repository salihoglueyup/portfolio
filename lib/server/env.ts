// Hangi sunucu özelliğinin açık olduğu ortam değişkenlerinden anlaşılır.
// Anahtar yoksa özellik kapalıdır ve site eski (anahtarsız) davranışına döner.
// Değişkenler Vercel'de değiştirilince yeni bir yayın gerekir.

const has = (...names: string[]) => names.every((name) => Boolean(process.env[name]));

export const features = {
  /** Sunucudan gönderim: Turnstile + en az bir hedef (Resend e-postası ve/veya Notion tablosu) */
  contact: () =>
    has("TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY") && (has("RESEND_API_KEY") || features.notionBriefs()),
  /** Talepleri Notion'daki tabloya yazmak */
  notionBriefs: () => has("NOTION_TOKEN", "NOTION_TALEPLER_ID"),
  /** Upstash Redis: sayaç, istek sınırı, aylık harcama */
  redis: () => has("UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"),
  /** "Bana sor": harcama tavanı Redis'te tutulduğu için Redis de şart */
  assistant: () => has("ANTHROPIC_API_KEY") && features.redis(),
};
