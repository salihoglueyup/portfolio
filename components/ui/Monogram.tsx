/**
 * EZS imzası: site ikonundaki (app/icon.svg) işaretin temaya uyan sürümü.
 * Renkler tema değişkenlerinden gelir; açık ve koyu temada okunur.
 */
export function Monogram({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="var(--color-accent)" />
      <path d="M8 49c8-6 16-6 24 0s16 6 24 0" fill="none" stroke="var(--color-bg)" strokeWidth="4" strokeLinecap="round" />
      <text
        x="32"
        y="36"
        fontFamily="var(--font-figtree), system-ui, sans-serif"
        fontSize="22"
        fontWeight="700"
        textAnchor="middle"
        fill="var(--color-bg)"
      >
        EZS
      </text>
    </svg>
  );
}
