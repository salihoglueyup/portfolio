/**
 * EZS imzası: site ikonundaki (app/icon.svg) işaretin temaya uyan sürümü.
 * Renkler tema değişkenlerinden gelir; açık ve koyu temada okunur.
 */
export function Monogram({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="var(--color-fg)" />
      <path d="M4 50 Q32 34 60 50" fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <text
        x="32"
        y="33"
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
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
