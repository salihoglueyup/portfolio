import Link from "next/link";
import { AppWindow, ArrowRight, BrainCircuit, FileText, Lock, ShieldCheck, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/services";

const chip = "rounded-lg border border-line bg-bg px-3 py-2 text-xs text-muted";

/** Her hizmetin ne yaptığını gösteren küçük çizim. */
const extras: Record<string, { icon: typeof Lock; span: string; visual: React.ReactNode }> = {
  ai: {
    icon: BrainCircuit,
    span: "md:col-span-4",
    visual: (
      <div className="flex flex-wrap items-center gap-2">
        <span className={`${chip} flex items-center gap-2`}>
          <FileText className="size-3.5 text-accent" /> Belgeleriniz
        </span>
        <span className="text-accent">→</span>
        <span className={chip}>Arama ve model</span>
        <span className="text-accent">→</span>
        <span className="rounded-lg border border-accent/40 bg-accent/15 px-3 py-2 text-xs">Kaynaklı yanıt</span>
      </div>
    ),
  },
  automation: {
    icon: Workflow,
    span: "md:col-span-2",
    visual: (
      <ol className="ml-1 space-y-3 border-l border-dashed border-accent/40 pl-4 text-xs text-muted">
        {["Form gelir", "Kayıt açılır", "Ekip haberdar olur"].map((step) => (
          <li key={step} className="relative">
            <span className="absolute -left-[21px] top-1 size-2 rounded-full bg-accent" />
            {step}
          </li>
        ))}
      </ol>
    ),
  },
  web: {
    icon: AppWindow,
    span: "md:col-span-2",
    visual: (
      <div className="space-y-2 rounded-lg border border-line bg-bg p-3">
        <div className="h-2 w-1/3 rounded-full bg-accent/70" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-8 rounded bg-surface" />
          <div className="h-8 rounded bg-surface" />
          <div className="h-8 rounded bg-surface" />
        </div>
        <div className="h-2 w-full rounded-full bg-line" />
        <div className="h-2 w-4/5 rounded-full bg-line" />
      </div>
    ),
  },
  security: {
    icon: ShieldCheck,
    span: "md:col-span-4",
    visual: (
      <ul className="grid gap-2 sm:grid-cols-3">
        {[
          ["Yönetici", "Tüm yetkiler"],
          ["Ekip", "Kendi kayıtları"],
          ["Misafir", "Yalnızca okuma"],
        ].map(([role, access]) => (
          <li key={role} className={chip}>
            <span className="flex items-center gap-1.5 text-fg">
              <Lock className="size-3 text-accent" /> {role}
            </span>
            <span className="mt-1 block">{access}</span>
          </li>
        ))}
      </ul>
    ),
  },
};

export function Services() {
  return (
    <section id="hizmetler" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        label="Hizmetler"
        title="Hangi derdiniz varsa oradan başlayalım."
        lead="Her biri tek başına işe yarar, birbirine bağlanınca tek bir sistem olur."
      />
      <div className="grid gap-4 md:grid-cols-6">
        {services.map((service) => {
          const { icon: Icon, span, visual } = extras[service.id];
          return (
            <article
              key={service.id}
              className={`reveal glow-card flex flex-col rounded-2xl border border-line bg-surface/60 p-7 ${span}`}
            >
              <p className="flex items-center gap-3 font-mono text-xs text-accent">
                <span className="rounded-lg border border-accent/30 bg-accent/10 p-2">
                  <Icon className="size-5" />
                </span>
                {service.title}
              </p>
              <h3 className="mt-5 text-xl font-medium tracking-tight">{service.question}</h3>
              <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
              <div className="mt-auto pt-6" aria-hidden="true">
                {visual}
              </div>
              <Link
                href={`/hizmetler/${service.slug}`}
                className="mt-6 inline-flex items-center gap-2 self-start text-sm text-accent hover:text-fg"
              >
                {service.title} ayrıntıları <ArrowRight className="size-4" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
