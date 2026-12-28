"use client";

import { useRef, useState } from "react";
import { Check, X } from "lucide-react";

type Durum = "idle" | "copied" | "failed";

/**
 * Panoya kopyalama ve sonucu. Sonuç 2,5 saniye (hata 5) durur, her kopyalamada süre baştan başlar. Süre etkide değil
 * burada tutulur: Next.js ayrılınan sayfayı gizleyip saklar, etki temizlenince eski sonuç dönüşte ekranda kalırdı.
 */
export function useKopyala() {
  const [state, setState] = useState<{ status: Durum; tekrar: number }>({ status: "idle", tekrar: 0 });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy(text: string) {
    let status: Durum = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      status = "failed";
    }
    setState((s) => ({ status, tekrar: s.tekrar + 1 }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState((s) => ({ ...s, status: "idle" })), status === "failed" ? 5000 : 2500);
  }

  return { ...state, copy };
}

/** Kopyalama simgesi: sonuç gelince onay ya da çarpı yumuşakça belirir */
export function KopyaSimgesi({ status, icon, className }: { status: Durum; icon: React.ReactNode; className: string }) {
  if (status === "idle") return icon;
  const Sonuc = status === "copied" ? Check : X;
  return <Sonuc aria-hidden="true" className={`belir ${className}`} />;
}

/** Ekran okuyucuya sonuç. Her kopyalamada yazı yeniden eklenir (`key`), aynı cümle de tekrar okunur. */
export function KopyaDuyurusu({ tekrar, children }: { tekrar: number; children: React.ReactNode }) {
  return (
    <span role="status" className="sr-only">
      <span key={tekrar}>{children}</span>
    </span>
  );
}

/** Metni kopyalayan düğme. Yazıların üçü de aynı yerde durur, bu yüzden sonuç gelince genişliği değişmez. */
export function KopyalaDugmesi({ text, icon, labels }: { text: string; icon: React.ReactNode; labels: { copy: string; copied: string; failed: string } }) {
  const { status, tekrar, copy } = useKopyala();
  return (
    <>
      <button type="button" onClick={() => copy(text)} className="dugme">
        <KopyaSimgesi status={status} icon={icon} className="size-4" />
        <span className="grid text-left *:[grid-area:1/1]">
          <span className={status === "idle" ? "" : "opacity-0"}>{labels.copy}</span>
          <span aria-hidden="true" className={status === "copied" ? "" : "invisible"}>
            {labels.copied}
          </span>
          <span aria-hidden="true" className={status === "failed" ? "" : "invisible"}>
            {labels.failed}
          </span>
        </span>
      </button>
      <KopyaDuyurusu tekrar={tekrar}>{status !== "idle" && labels[status]}</KopyaDuyurusu>
    </>
  );
}
