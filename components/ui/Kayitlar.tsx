import type { LucideIcon } from "lucide-react";
import { Simge } from "@/components/ui/Simge";
import type { Entry } from "@/lib/data/resume";

/** Özgeçmiş kayıtları (iş, okul, sertifika): her biri simgeli bir satır */
export function Kayitlar({ icon, entries }: { icon: LucideIcon; entries: Entry[] }) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={`${entry.place}-${entry.role}`} className="satir">
          <div className="grid grid-cols-[auto_minmax(0,1fr)]">
            <Simge icon={icon} className="mx-[min(1rem,4vw)] mt-4" />
            <div className="border-l border-dashed border-line py-3.5 pl-[min(1rem,4vw)] pr-[min(1rem,4vw)]">
              {/* Tarihler geniş ekranda sağda alt alta gelir, telefonda kurumun altındadır */}
              <div className="grid grid-cols-[minmax(0,1fr)] items-baseline gap-x-5 md:grid-cols-[minmax(0,1fr)_auto]">
                <h3 className="text-[1.0625rem] font-semibold leading-snug">{entry.role}</h3>
                <p className="mt-0.5 text-[0.9375rem] text-muted md:col-span-2">{entry.place}{entry.mode && ` · ${entry.mode}`}</p>
                <p className="bilgi md:col-start-2 md:row-start-1">{entry.period}</p>
              </div>
              {entry.summary && <p className="mt-1.5">{entry.summary}</p>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
