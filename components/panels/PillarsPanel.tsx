"use client";

import React from "react";
import { PILLARS } from "@/lib/data/pillars";
import { Building2, Layers, BrainCircuit, Container, CheckCircle } from "lucide-react";

export const PillarsPanel: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case "Building2":
        return <Building2 className="w-4 h-4 text-emerald-400" />;
      case "Layers":
        return <Layers className="w-4 h-4 text-teal-400" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-4 h-4 text-mint-400 text-emerald-300" />;
      case "Container":
        return <Container className="w-4 h-4 text-cyan-400" />;
      default:
        return <Layers className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-5">
      <div className="max-w-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Kurumsal Sistemlerin 4 Temel Taşı
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          Yüksek yük altında çalışan kurumsal ürünlerin sürdürülebilir, güvenli ve ölçeklenebilir olması için geliştirdiğim uzmanlık disiplinleri.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="p-4 rounded-xl glass-card flex flex-col justify-between group hover:border-emerald-500/40 relative overflow-hidden"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-500/20 flex items-center justify-center shadow-inner">
                  {getIcon(pillar.iconName)}
                </div>
                <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  PILLAR 0{pillar.id === "enterprise-saas" ? "1" : pillar.id === "full-stack" ? "2" : pillar.id === "applied-ai" ? "3" : "4"}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                {pillar.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-500/10">
              <div className="text-[10px] font-mono text-emerald-400/90 mb-1.5 flex items-center gap-1.5">
                <CheckCircle className="w-3 h-3 text-emerald-400" />
                <span>KRİTİK YETKİNLİKLER:</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {pillar.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 hover:bg-emerald-500/15 text-slate-300 border border-emerald-500/15 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
