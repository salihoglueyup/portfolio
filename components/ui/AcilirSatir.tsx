import { ChevronsDownUp, ChevronsUpDown, type LucideIcon } from "lucide-react";
import { MasaustundeAcik } from "@/components/ui/MasaustundeAcik";
import { Simge } from "@/components/ui/Simge";

/** Tıklayınca açılan satır (projeler, sorular, form). `open` verilirse geniş ekranda açık, telefonda kapalı başlar; `hash` adresiyle gelinirse telefonda da açılır. */
export function AcilirSatir({
  icon,
  title,
  note,
  lead,
  open,
  hash,
  children,
}: {
  icon?: LucideIcon;
  title: string;
  note?: string;
  lead?: string;
  open?: boolean;
  hash?: `#${string}`;
  children: React.ReactNode;
}) {
  const className = "acilir group/satir";
  const content = (
    <>
      <summary className="grid cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center hover:text-accent group-open/satir:bg-surface [&::-webkit-details-marker]:hidden">
        {icon ? <Simge icon={icon} className="mx-[min(1rem,4vw)]" /> : <span />}
        <div className={`py-3.5 ${icon ? "border-l border-dashed border-line pl-[min(1rem,4vw)]" : "ic"}`}>
          <h3 className="text-[1.0625rem] font-semibold leading-snug">
            {title}
            {note && (
              <>
                <span className="sr-only">, </span>
                <span className="bilgi block font-normal md:ml-2.5 md:inline">{note}</span>
              </>
            )}
          </h3>
          {lead && <p className="mt-0.5 text-[0.9375rem] text-muted">{lead}</p>}
        </div>
        <ChevronsUpDown aria-hidden="true" className="mx-[min(1rem,4vw)] size-4 text-muted group-open/satir:hidden" />
        <ChevronsDownUp aria-hidden="true" className="mx-[min(1rem,4vw)] hidden size-4 text-accent group-open/satir:block" />
      </summary>
      <div className="ic border-t border-line py-5">{children}</div>
    </>
  );
  return (
    <div className="satir">
      {open ? (
        <MasaustundeAcik hash={hash} className={className}>
          {content}
        </MasaustundeAcik>
      ) : (
        <details className={className}>{content}</details>
      )}
    </div>
  );
}
