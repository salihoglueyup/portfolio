import React from "react";
import { HERO_METRICS } from "@/lib/data/metrics";
import { HeroScene3D } from "@/components/3d/HeroScene3D";
import { ArrowRight, Layers, CheckCircle2 } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-32 pb-20 overflow-hidden bg-grid-pattern">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] bg-radial-gradient pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 space-y-7">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-blue-700 text-xs font-mono font-semibold tracking-wide shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
              </span>
              <span>ENTERPRISE SYSTEMS & AI ARCHITECT</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.14]">
              Şirketlerin Karmaşık Süreçlerini{" "}
              <span className="text-blue-600 underline decoration-blue-200 decoration-wavy decoration-2">
                Ölçekleyen
              </span>{" "}
              Kurumsal Sistemler.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              Full-Stack mühendislik, DevOps altyapısı ve yapay zeka otomasyonlarını;
              çok kiracılı (multi-tenant) veri güvenliği ve üretim ortamı (production-ready)
              standartlarıyla birleştiren uçtan uca mimariler.
            </p>

            {/* Highlights row */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-600 font-medium pt-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                %99.98 Uptime Garantisi
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Multi-Tenant Veri İzolasyonu
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Docker & CI/CD Hazır
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#vakalar"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/25 active:scale-95"
              >
                <span>Vaka Analizlerini İncele</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#mimari"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300 text-slate-700 font-semibold text-sm transition-all shadow-xs active:scale-95"
              >
                <Layers className="w-4 h-4 text-slate-500" />
                <span>3D Sistem Mimarisi</span>
              </a>
            </div>

            {/* Metrics Bar */}
            <div className="pt-7 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-700">{metric.label}</div>
                  <div className="text-[11px] text-slate-500">{metric.subtext}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Architecture Canvas */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl bg-white/70 backdrop-blur-md border border-slate-200/80 p-2 sm:p-4 shadow-xl shadow-slate-200/40 relative">
              <HeroScene3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
