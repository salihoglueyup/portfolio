"use client";

import { useLayoutEffect, useState } from "react";
import { FileText } from "lucide-react";
import { RadioPills } from "@/components/ui/RadioPills";
import { SpokenResult } from "@/components/ui/SpokenResult";
import type { Locale } from "@/lib/i18n";
import { TOOL_TITLES } from "@/lib/tools/basliklar";
import { DOCUMENTS, QUESTIONS, findSource, markWords } from "@/lib/tools/kaynakBul";

const text = {
  tr: {
    note: "Uydurma bir şirketin üç kısa belgesi. Dil modeli yok: parçalar soruyla ortak kelimeye göre seçiliyor. Gerçek asistan anlamına göre arar ve yanıtı kendi cümlesiyle yazar.",
    ask: "Bir soru seç",
    withTitle: "Belge başlığını her parçaya ekle",
    found: "Bulunan kaynak",
    none: "Belgelerde bu sorunun cevabı yok.",
    noneNote: "Hiçbir parça soruyla eşleşmedi. İyi kurulmuş bir asistan burada tahmin yürütmez, bilmediğini söyler.",
    wrong: "Yanlış belge.",
    wrongNote: (right: string) => `Doğrusu “${right}” idi. İki parça aynı puanı aldı, çünkü hangi belgeden geldikleri parçanın içinde yazmıyor. Başlığı ekleyince düzelir.`,
    documents: "Belgeler ve eşleşen kelimeler",
    score: (n: number) => `${n} ortak kelime`,
    chosen: "seçildi",
  },
  en: {
    note: "Three short documents of an invented company. There is no language model: parts are picked by the words they share with the question. A real assistant searches by meaning and writes the answer in its own words.",
    ask: "Pick a question",
    withTitle: "Add the document title to every part",
    found: "Source found",
    none: "The documents do not answer this question.",
    noneNote: "No part matched the question. A well-built assistant does not guess here; it says it does not know.",
    wrong: "Wrong document.",
    wrongNote: (right: string) => `It should have been “${right}”. Two parts got the same score, because nothing in the part says which document it came from. Adding the title fixes it.`,
    documents: "Documents and matching words",
    score: (n: number) => `${n} shared ${n === 1 ? "word" : "words"}`,
    chosen: "picked",
  },
};

/** Belge asistanının doğru kaynağı nasıl bulduğunu, ne zaman karıştırdığını gösterir (lib/tools/kaynakBul.ts). `duz`: başlığını sayfanın verdiği yerde kutusuz durur. */
export function KaynakDemo({ locale, duz }: { locale: Locale; duz?: boolean }) {
  const t = text[locale];
  const documents = DOCUMENTS[locale];
  const questions = QUESTIONS[locale];
  const [index, setIndex] = useState(0);
  const [withTitle, setWithTitle] = useState(false);
  /** Kaçıncı seçim. İlk açılışta her şey çizili durur; seçince kelimelerin altı, ardından seçilen parçanın kenarı bir kez çizilir. */
  const [run, setRun] = useState(0);
  // Next.js sayfayı saklar: geri gelince çizim baştan oynamasın
  useLayoutEffect(() => () => setRun(0), []);
  const { text: question, source } = questions[index];
  const { stems, parts, best } = findSource(question, locale, withTitle);
  const wrong = best !== undefined && best.document !== source;
  /** `order`: belgenin sırası; kelimelerin altı belge belge, soldan sağa çizilir */
  const marked = (value: string, order = 0) =>
    markWords(value, stems, locale).map(({ piece, match }, i) =>
      match ? (
        <mark key={i} className="iz" style={{ "--gecikme": `${order * 100 + Math.min(i, 20) * 10}ms` } as React.CSSProperties}>
          {piece}
        </mark>
      ) : (
        piece
      ),
    );
  const verdict = best ? `${wrong ? `${t.wrong} ` : ""}${t.found}: ${documents[best.document].title}. ${best.text}` : t.none;

  return (
    <figure className={duz ? "" : "not-prose border border-line bg-surface p-4 sm:p-6"}>
      <figcaption className={duz ? "sr-only" : "mb-2 text-lg font-semibold leading-snug"}>{TOOL_TITLES.kaynak[locale]}</figcaption>
      <p className="max-w-[41rem] text-sm text-muted">{t.note}</p>

      <RadioPills label={t.ask} options={questions.map((q, i) => ({ value: i, label: q.text }))} value={index} onChange={(i) => {
          setIndex(i);
          setRun(run + 1);
        }} />
      <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 py-1 text-sm">
        <input type="checkbox" checked={withTitle} onChange={(e) => {
            setWithTitle(e.target.checked);
            setRun(run + 1);
          }} className="size-4 accent-[var(--color-accent)]" />
        {t.withTitle}
      </label>

      <SpokenResult text={verdict} />
      {/* Yükseklik sabit: soru değişince alttaki belgeler zıplamasın */}
      <div className={`mt-4 min-h-36 border-l-2 pl-4 ${best && !wrong ? "border-accent" : "border-field"}`}>
        {best ? (
          <>
            <p className="bilgi">
              {t.found}: {documents[best.document].title}
            </p>
            <p key={run} data-iz={run > 0 || undefined} className="mt-1.5 text-[1.0625rem] font-[550] leading-snug">
              “{marked(best.text)}”
            </p>
            {wrong && source !== undefined && (
              <p className="mt-2.5 text-sm">
                <strong className="font-semibold">{t.wrong}</strong> {t.wrongNote(documents[source].title)}
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-[1.0625rem] font-[550] leading-snug">{t.none}</p>
            <p className="mt-2 text-sm">{t.noneNote}</p>
          </>
        )}
      </div>

      <p className="mt-6 text-sm font-semibold">{t.documents}</p>
      <div key={run} data-iz={run > 0 || undefined} className="mt-2.5 grid gap-3 md:grid-cols-3">
        {documents.map((document, d) => (
          <div key={document.title} className="border border-line bg-bg">
            <p className="flex items-center gap-2 border-b border-line px-3 py-2 text-sm font-semibold">
              <FileText aria-hidden="true" className="size-3.5 shrink-0" /> {document.title}
            </p>
            <ul>
              {parts
                .filter((p) => p.document === d)
                .map((p) => {
                  const chosen = p === best;
                  return (
                    <li key={p.part} className={`px-3 py-2.5 pl-3.5 text-sm leading-relaxed not-first:border-t not-first:border-line ${chosen ? "iz-secilen relative bg-soft" : ""}`}>
                      {withTitle && <span className="block text-muted">{marked(`${document.title}:`, d)}</span>}
                      <span className="block">{marked(p.text, d)}</span>
                      <span className="bilgi mt-1 block">
                        {t.score(p.score)}
                        {chosen && ` · ${t.chosen}`}
                      </span>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  );
}
