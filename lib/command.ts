/** Aramada büyük/küçük harf ve Türkçe işaretler (ı, ş, ğ…) fark etmez. */
export function normalize(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export interface CommandItem {
  group: string;
  label: string;
  hint?: string;
  /** Adres ya da eylem adı */
  href?: string;
  action?: "language" | "theme" | "ask";
}

export function filterCommands(items: CommandItem[], query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  const found = items.filter((item) => {
    const text = normalize(`${item.label} ${item.hint ?? ""} ${item.group}`);
    return words.every((w) => text.includes(w));
  });
  // Adında geçenler, yalnızca içeriğinde geçenlerden önce gelir
  const named = (item: CommandItem) => words.every((w) => normalize(item.label).includes(w));
  return [...found.filter(named), ...found.filter((item) => !named(item))];
}
