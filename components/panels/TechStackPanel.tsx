"use client";

import React from "react";
import { TECH_STACK } from "@/lib/data/techStack";
import { Layout, Server, Database, BrainCircuit, Container } from "lucide-react";

export const TechStackPanel: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    if (category.includes("Frontend")) return <Layout className="w-3.5 h-3.5 text-emerald-400" />;
    if (category.includes("Backend")) return <Server className="w-3.5 h-3.5 text-teal-400" />;
    if (category.includes("Veritabanı")) return <Database className="w-3.5 h-3.5 text-emerald-400" />;
    if (category.includes("Yapay Zeka")) return <BrainCircuit className="w-3.5 h-3.5 text-mint-400 text-emerald-300" />;
    return <Container className="w-3.5 h-3.5 text-cyan-400" />;
  };

  return (
    <div className="space-y-5">
      <div className="max-w-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Kurumsal Teknoloji Yığını & Matris
        </h2>
        <p className="text-xs text-slate-300 mt-0.5">
          Modern web, güvenli backend, dağıtık kuyruklar, vektör veritabanları ve platform otomasyonu için kanıtlanmış araç seti.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {TECH_STACK.map((group, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl glass-card flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-2 border-b border-emerald-500/10 pb-2">
              <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/20">
                {getCategoryIcon(group.category)}
              </div>
              <h3 className="text-xs font-bold text-white">{group.category}</h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item, iIdx) => (
                <div
                  key={iIdx}
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono transition-all border ${
                    item.isPrimary
                      ? "bg-emerald-500/20 text-emerald-200 border-emerald-500/35 shadow-xs"
                      : "bg-black/40 text-slate-300 border-white/5 hover:border-emerald-500/20"
                  }`}
                >
                  <span>{item.name}</span>
                  {item.badgeText && (
                    <span className="text-[8px] px-1 rounded bg-emerald-500/30 text-emerald-200 font-sans uppercase font-bold">
                      {item.badgeText}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
