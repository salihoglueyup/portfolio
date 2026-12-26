import { getHub } from "@/lib/data/flows";
import type { Locale } from "@/lib/i18n";

// Bağlantı çizgileri 100×100 alanda; kutuların ortasına denk gelir ve alanla birlikte esner.
const spread = (n: number) => Array.from({ length: n }, (_, i) => 6.7 + (i * 86.6) / (n - 1));

function Hat({ paths }: { paths: string[] }) {
  return (
    <span aria-hidden="true" className="merkez-hat">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="var(--color-field)">
        {paths.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </span>
  );
}

/** Birçok parçanın tek uygulamada birleştiği proje şeması (lib/data/flows.ts: hubs). Kutular gerçek yazıdır. */
export function Merkez({ proje, locale }: { proje: string; locale: Locale }) {
  const { label, parts, center, outside } = getHub(proje, locale);
  return (
    <figure aria-label={label} className="@container my-7 first:mt-0 last:mb-0">
      <div className="merkez text-[0.9375rem] font-[550] leading-snug">
        <ul role="list" className="merkez-kol">
          {parts.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
        <Hat paths={spread(parts.length).map((y) => `M0 ${y}H50V50H100`)} />
        <p className="border border-accent bg-soft px-3.5 py-4">
          {center.name}
          <span className="block text-sm font-normal">{center.detail}</span>
        </p>
        <Hat paths={outside.map((_, i) => `M0 50H50V${((i + 0.5) * 100) / outside.length}H100`)} />
        <ul role="list" className="merkez-kol sag">
          {outside.map((item) => (
            <li key={item.name}>
              {item.name}
              <span className="block text-sm font-normal text-muted">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
