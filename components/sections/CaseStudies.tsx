import React from "react";
import { CASE_STUDIES } from "@/lib/data/caseStudies";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, TrendingUp, Cpu, AlertCircle } from "lucide-react";

export const CaseStudies: React.FC = () => {
  return (
    <section id="vakalar" className="py-24 border-t border-slate-200/70 relative bg-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="Vaka Çalışmaları (Case Studies)"
          title="Milyonluk Süreçleri Optimize Eden Çözümler"
          description="Sadece kod değil, kurumsal işletmelere doğrudan ölçülebilir iş değeri, operasyonel tasarruf ve hız kazandıran gerçek vaka modelleri."
        />

        <div className="space-y-12">
          {CASE_STUDIES.map((study, index) => (
            <div
              key={study.id}
              className="rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Meta info */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 font-bold">
                    VAKA 0{index + 1}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-semibold">
                    {study.category}
                  </span>
                </div>

                {study.isAiPowered && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>AI-Powered Workflow</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
                {study.title}
              </h3>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Problem Statement */}
                <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-700 uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>Kurumsal Problem & İhtiyaç:</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    {study.problem}
                  </p>
                </div>

                {/* Architecture & Solution */}
                <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
                    <Cpu className="w-4 h-4 text-blue-600" />
                    <span>Uygulanan Mimari Çözüm:</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    {study.architecture}
                  </p>
                </div>
              </div>

              {/* Technical Implementation Note */}
              <div className="mb-8 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 font-medium">
                <span className="font-mono text-slate-900 font-bold mr-2">
                  Teknik Yığın & Mimarî Kararlar:
                </span>
                <span>{study.technicalDetails}</span>
              </div>

              {/* Results & Metrics */}
              <div className="pt-6 border-t border-slate-100">
                <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Ölçülebilir İş Sonuçları & Etki:</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {study.results.map((res) => (
                    <div
                      key={res.label}
                      className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1"
                    >
                      <div className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-700">
                        {res.value}
                      </div>
                      <div className="text-xs font-medium text-slate-700">{res.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Footer */}
              <div className="mt-8 pt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {study.techStack.map((tech) => (
                    <Badge key={tech} variant="neutral" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
