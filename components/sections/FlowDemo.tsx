import { Circle, CircleCheck, LoaderCircle, Pause, Play } from "lucide-react";

const steps = ["Müşteri sorusu geldi", "Belge taraması", "Kaynaklı yanıt", "Ekip bildirimi"];

/**
 * Girişteki temsili akış. Animasyon tamamen CSS (globals.css, "flow-demo").
 * Hareket kapalıyken bütün adımlar tamamlanmış görünür.
 */
export function FlowDemo() {
  return (
    <div className="flow-demo mx-auto w-full max-w-md rounded-2xl border border-accent/25 bg-bg/75 text-left shadow-[0_20px_60px_-20px_rgb(90_169_230/0.55)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <p className="font-mono text-[11px] text-muted">demo · temsili akış</p>
        <label className="flow-toggle flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-muted hover:text-fg">
          <input type="checkbox" className="sr-only" aria-label="Demo animasyonunu durdur" />
          <span className="flow-pause items-center gap-1.5">
            <Pause className="size-3" /> Durdur
          </span>
          <span className="flow-play items-center gap-1.5">
            <Play className="size-3" /> Devam et
          </span>
        </label>
      </div>
      <ol className="space-y-1 px-4 py-3">
        {steps.map((step, i) => (
          <li key={step} className={`flow-row flow-row-${i} flex items-center gap-3 py-1 text-sm`}>
            <span className="relative size-4 shrink-0" aria-hidden="true">
              <Circle className={`flow-wait flow-wait-${i} absolute inset-0 size-4 text-muted opacity-0`} />
              <span className={`flow-busy flow-busy-${i} absolute inset-0 opacity-0`}>
                <LoaderCircle className="flow-spin size-4 text-fg" />
              </span>
              <CircleCheck className={`flow-done flow-done-${i} absolute inset-0 size-4 text-accent`} />
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
