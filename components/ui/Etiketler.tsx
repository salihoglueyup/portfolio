/** Kullanılan araçlar: tek satırlık küçük etiketler */
export function Etiketler({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="bilgi border border-line bg-surface px-1.5 leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}
