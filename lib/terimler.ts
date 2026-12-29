/** Yalnızca baş harfi büyük (ya da hiç büyük harfi olmayan) teknik adlar düz kelimeden ayırt edilemez; metinlerde geçenler burada durur. */
const ADLAR = ["Docker", "Gemini", "Grafana", "Haystack", "Kubernetes", "Notion", "Ollama", "Playwright", "Prometheus", "Turnstile", "Zapier"];

const TERIM = new RegExp(
  "(?<![\\p{L}\\d./_-])(?:" +
    [
      // LSTM, JWT, CICIDS2017; İngilizce çoğulda s atılır (PDFs → PDF)
      "\\p{Lu}{2}[\\p{Lu}\\d-]*(?=s?(?![\\p{L}\\d]))",
      // MeiliSearch, FastAPI
      "\\p{Lu}\\p{Ll}+\\p{Lu}[\\p{L}\\d]*(?![\\p{L}\\d])",
      // Next.js
      "\\p{L}+\\.js(?![\\p{L}\\d])",
      // n8n
      "\\p{L}\\d+\\p{L}+(?![\\p{L}\\d])",
      `(?:${ADLAR.join("|")})(?![\\p{L}\\d])`,
    ].join("|") +
    ")",
  "gu",
);

/** Metinde geçen teknik adlar. Aramada görünmez, yalnızca eşleşmeye yarar. */
export function terimler(markdown: string): string[] {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\]\([^)]*\)/g, "] ")
    .replace(/https?:\/\/\S+/g, " ");
  return [...new Set(text.match(TERIM) ?? [])];
}
