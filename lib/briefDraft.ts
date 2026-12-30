// Hesaplayıcıdan forma geçen taslak. Yalnızca sayfanın belleğinde durur: adrese yazılmaz, tarayıcıda saklanmaz.

export interface BriefDraft {
  /** Notu alacak formun kimliği (ana sayfadakinin kimliği yok); başka sayfadaki form yanlışlıkla almasın */
  target?: string;
  /** Notu gönderen araç: yeni not yalnızca aynı aracın eski notunun yerine geçer */
  source: "hesap" | "liste" | "is" | "senaryo";
  /** Formdaki konu seçeneği */
  service: string;
  /** Mesaja eklenecek cümle */
  note: string;
  /** Mesaj boşsa notun altına konur; ziyaretçi devamını yazar */
  prompt: string;
}

let pending: BriefDraft | undefined;
const listeners = new Set<() => void>();

export function sendDraft(draft: BriefDraft) {
  pending = draft;
  listeners.forEach((listener) => listener());
}

/** Bekleyen taslağı yalnızca hedef forma ve bir kez verir. */
export function takeDraft(formId?: string) {
  if (pending?.target !== formId) return;
  const draft = pending;
  pending = undefined;
  return draft;
}

export function onDraft(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Notu mesaja ekler, ziyaretçinin yazdığını silmez. `previous` aynı aracın daha önce eklediği nottur:
 * hesap değişip tekrar eklenirse eskisinin yerine yenisi geçer.
 */
export function mergeDraft(message: string, { note, prompt }: Pick<BriefDraft, "note" | "prompt">, previous?: string) {
  if (previous && message.includes(previous)) return message.replace(previous, () => note);
  // Aynı cümle hazır cümlelerden de eklenmiş olabilir: ikinci kez yazılmaz
  const rest = message.trim() === note ? "" : message.trim();
  if (rest.includes(note)) return message;
  return rest ? `${message.trimEnd()}\n\n${note}` : `${note}\n\n${prompt} `;
}
