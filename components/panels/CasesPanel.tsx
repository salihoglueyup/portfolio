"use client";

import React, { useState } from "react";
import { CASE_STUDIES } from "@/lib/data/caseStudies";
import { Sparkles, CheckCircle2 } from "lucide-react";

export const CasesPanel: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASE_STUDIES[0].id);
  const activeCase =
    CASE_STUDIES.find((c) => c.id === activeCaseId) || CASE_STUDIES[0];

  return (
    <div className="space-y-5">
      <div className="max-w-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Gerçek Kurumsal Vaka Analizleri
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          Yüksek yük, kritik iş gereksinimleri ve kanıtlanmış ROI (Yatırım Getirisi) sağlayan mühendislik çözümleri.
        </p>
      </div>

      {/* Case Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {CASE_STUDIES.map((c, idx) => {
          const isSelected = c.id === activeCase.id;
          return (
            <button
              key={c.id}
              onClick={() => setActiveCaseId(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border text-left flex items-center gap-2 ${
                isSelected
                  ? "bg-emerald-500/25 border-emerald-500/50 text-white shadow-md shadow-emerald-500/20"
                  : "bg-[#06140f]/60 border-emerald-500/10 text-slate-400 hover:text-slate-200 hover:bg-[#091f17]"
              }`}
            >
              <span className="font-mono text-[10px] text-emerald-400">0{idx + 1}</span>
              <span className="line-clamp-1">{c.title.split("&")[0]}</span>
              {c.isAiPowered && (
                <span className="px-1.5 py-0.2 rounded text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                  AI
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Case Deep Dive Card */}
      <div className="p-4 sm:p-5 rounded-2xl glass-card space-y-4 border border-emerald-500/30">
        <div className="border-b border-emerald-500/10 pb-3 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 uppercase">
              {activeCase.category}
            </span>
            {activeCase.isAiPowered && (
              <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/30">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                <span>AI POWERED WORKFLOW</span>
              </span>
            )}
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            {activeCase.title}
          </h3>
        </div>

        {/* 2-Column: Problem & Mimari vs. Sonuç Metrikleri */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/20 space-y-1">
              <div className="font-mono text-[10px] font-bold text-red-400 uppercase tracking-wider">
                KARŞILAŞILAN PROBLEM:
              </div>
              <p className="text-slate-300 leading-relaxed">{activeCase.problem}</p>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-1">
              <div className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                MİMARİ ÇÖZÜM:
              </div>
              <p className="text-slate-300 leading-relaxed">{activeCase.architecture}</p>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/10 space-y-1">
              <div className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                TEKNİK DETAYLAR & ENTEGRASYON:
              </div>
              <p className="text-slate-300 leading-relaxed">{activeCase.technicalDetails}</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
              ÖLÇÜLEBİLİR SONUÇLAR (ROI):
            </div>

            <div className="grid grid-cols-2 gap-2">
              {activeCase.results.map((res, rIdx) => (
                <div
                  key={rIdx}
                  className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex flex-col justify-between"
                >
                  <div className="text-base sm:text-lg font-extrabold text-emerald-300 font-mono">
                    {res.value}
                  </div>
                  <div className="text-[10px] text-slate-300 mt-0.5 font-medium">
                    {res.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <div className="text-[10px] font-mono text-slate-400 mb-1.5">
                KULLANILAN TEKNOLOJİLER:
              </div>
              <div className="flex flex-wrap gap-1">
                {activeCase.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 border border-emerald-500/15 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
