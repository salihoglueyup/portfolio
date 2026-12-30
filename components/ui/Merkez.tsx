import { SekilAlti } from "@/components/ui/SekilAlti";
import { getHub } from "@/lib/data/flows";
import type { Locale } from "@/lib/i18n";

// Bağlantı çizgileri 100×100 alanda; kutuların ortasına denk gelir ve alanla birlikte esner.
const spread = (n: number) => Array.from({ length: n }, (_, i) => 6.7 + (i * 86.6) / (n - 1));

/** Kollar ortadaki dik gövdeye, gövde de merkeze bağlanır. Her parça bir kez çizilir: üst üste binen çizgi koyulaşır. */
function Hat({ ys, sag }: { ys: number[]; sag?: boolean }) {
  const arms = ys.map((y) => (sag ? `M50 ${y}H100` : `M0 ${y}H50`)).join("");
  const trunk = `M50 ${Math.min(...ys)}V${Math.max(...ys)}`;
  return (
    <span aria-hidden="true" className="merkez-hat cizilir">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="var(--color-field)">
        <path d={`${arms}${trunk}${sag ? "M0 50H50" : "M50 50H100"}`} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

/** Birçok parçanın tek uygulamada birleştiği proje şeması (lib/data/flows.ts: hubs). Kutular gerçek yazıdır; bağlantılar ekrana gelince bir kez çizilir. */
export function Merkez({ proje, locale }: { proje: string; locale: Locale }) {
  const { label, parts, center, outside } = getHub(proje, locale);
  return (
    <figure className="@container my-7 first:mt-0 last:mb-0">
      <div className="merkez text-[0.9375rem] font-[550] leading-snug">
        <ul role="list" className="merkez-kol">
          {parts.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
        <Hat ys={spread(parts.length)} />
        <p className="border border-accent bg-soft px-3.5 py-4">
          {center.name}
          <span className="block text-sm font-normal">{center.detail}</span>
        </p>
        <Hat sag ys={outside.map((_, i) => ((i + 0.5) * 100) / outside.length)} />
        <ul role="list" className="merkez-kol sag">
          {outside.map((item) => (
            <li key={item.name}>
              {item.name}
              <span className="block text-sm font-normal text-muted">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <SekilAlti>{label}</SekilAlti>
    </figure>
  );
}
