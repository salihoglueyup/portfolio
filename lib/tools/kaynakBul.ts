// Belge asistanının "kaynağı bulma" adımını gösteren demo. Dil modeli yok: soru ile parçalar ortak kelimeye
// göre eşleşir. Belgeler uydurma bir şirketindir; gerçek kurum adı ya da kuralı yazma.

import type { Locale } from "../i18n";

export interface SampleDocument {
  title: string;
  /** Belgenin aranan parçaları */
  parts: string[];
}

export interface SampleQuestion {
  text: string;
  /** Cevabın durduğu belgenin sırası; belgelerde cevabı yoksa undefined */
  source?: number;
}

export const DOCUMENTS: Record<Locale, SampleDocument[]> = {
  tr: [
    {
      title: "İzin yönetmeliği",
      parts: ["Yıllık izin, bir yılını dolduran çalışan için 14 iş günüdür.", "Başvuru en az beş iş günü önce yapılır. Onayı ekip yöneticisi verir."],
    },
    {
      title: "Masraf kuralları",
      parts: ["Yol ve yemek ücretleri fiş karşılığında ödenir.", "Başvuru ayın son gününe kadar yapılır. Onayı muhasebe verir."],
    },
    {
      title: "Cihaz kullanımı",
      parts: ["Bilgisayar arızası aynı gün destek ekibine bildirilir.", "Sisteme yalnızca şirket bilgisayarından girilir."],
    },
  ],
  en: [
    {
      title: "Leave policy",
      parts: ["Annual leave is 14 working days for employees who have completed one year.", "Requests are made at least five working days ahead. The team lead approves them."],
    },
    {
      title: "Expense rules",
      parts: ["Travel and meals are paid back against receipts.", "Requests are made by the last day of the month. Accounting approves them."],
    },
    {
      title: "Device use",
      parts: ["A broken computer is reported to the support team the same day.", "Systems are accessed only from a company computer."],
    },
  ],
};

export const QUESTIONS: Record<Locale, SampleQuestion[]> = {
  tr: [
    { text: "Masraf başvurusunu kim onaylıyor?", source: 1 },
    { text: "Yıllık izin kaç gün?", source: 0 },
    { text: "Kendi bilgisayarımdan sisteme girebilir miyim?", source: 2 },
    { text: "Kreş yardımı var mı?" },
  ],
  en: [
    { text: "Who approves an expense request?", source: 1 },
    { text: "How many days of annual leave do I get?", source: 0 },
    { text: "Can I access the systems from my own computer?", source: 2 },
    { text: "Is there a childcare allowance?" },
  ],
};

/** Aramaya katkısı olmayan soru kelimeleri */
const SKIP: Record<Locale, string[]> = {
  tr: ["kim", "kaç", "var", "kendi", "miyim"],
  en: ["who", "how", "many", "get", "can", "the", "from", "own", "there"],
};

/** Ekler aramayı bozmasın diye kelimenin başına bakılır. İngilizcede daha uzun: dört harfte "computer" ile "company" aynı çıkar. */
const STEM: Record<Locale, number> = { tr: 4, en: 6 };
const stem = (word: string, locale: Locale) => word.toLocaleLowerCase(locale).slice(0, STEM[locale]);
const words = (text: string) => text.match(/[\p{L}\d]+/gu) ?? [];

export function searchStems(question: string, locale: Locale) {
  const useful = words(question).filter((w) => w.length > 2 && !SKIP[locale].includes(w.toLocaleLowerCase(locale)));
  return [...new Set(useful.map((w) => stem(w, locale)))];
}

const hit = (word: string, stems: string[], locale: Locale) => {
  const s = stem(word, locale);
  return stems.find((q) => s === q || (q.length === 3 && s.startsWith(q)));
};

/** Metni, soruyla eşleşen kelimeler işaretli parçalar hâlinde verir (ekranda vurgulamak için) */
export function markWords(text: string, stems: string[], locale: Locale) {
  return text.split(/([\p{L}\d]+)/u).map((piece) => ({ piece, match: Boolean(piece) && hit(piece, stems, locale) !== undefined }));
}

export interface FoundPart {
  document: number;
  part: number;
  text: string;
  /** Sorudaki kaç kelime bu parçada geçiyor */
  score: number;
}

/** Bir parçanın cevap sayılması için gereken en az ortak kelime */
export const MIN_SCORE = 2;

/**
 * Parçaları soruyla ortak kelime sayısına göre sıralar. `withTitle` belge başlığını her parçanın başına ekler.
 * `best` yoksa hiçbir parça eşiği geçmemiştir. `tie`: aynı puanı alan başka belge var, sıradaki ilk parça seçildi.
 */
export function findSource(question: string, locale: Locale, withTitle: boolean) {
  const stems = searchStems(question, locale);
  const parts: FoundPart[] = DOCUMENTS[locale].flatMap(({ title, parts }, document) =>
    parts.map((text, part) => {
      const found = words(withTitle ? `${title} ${text}` : text).map((w) => hit(w, stems, locale));
      return { document, part, text, score: new Set(found.filter(Boolean)).size };
    }),
  );
  const top = Math.max(...parts.map((p) => p.score));
  const winners = parts.filter((p) => p.score === top);
  const best = top >= MIN_SCORE ? winners[0] : undefined;
  return { stems, parts, best, tie: Boolean(best) && winners.some((p) => p.document !== best!.document) };
}
