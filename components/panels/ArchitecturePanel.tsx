"use client";

import React, { useState } from "react";
import { ARCHITECTURE_LAYERS } from "@/lib/data/architecture";
import {
  Monitor,
  ShieldCheck,
  GitBranch,
  BrainCircuit,
  Database,
  Server,
  CheckCircle2,
} from "lucide-react";

export const ArchitecturePanel: React.FC = () => {
  const [selectedLayerId, setSelectedLayerId] = useState<number>(1);
  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) || ARCHITECTURE_LAYERS[0];

  const getLayerIcon = (iconName: string) => {
    switch (iconName) {
      case "Monitor":
        return <Monitor className="w-3.5 h-3.5" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-3.5 h-3.5" />;
      case "GitBranch":
        return <GitBranch className="w-3.5 h-3.5" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-3.5 h-3.5" />;
      case "Database":
        return <Database className="w-3.5 h-3.5" />;
      case "Server":
        return <Server className="w-3.5 h-3.5" />;
      default:
        return <Server className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-5">
      <div className="max-w-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Uçtan Uca Kurumsal Mimarinin Anatomisi
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          Bir kurumsal sistemin tarayıcıdan veritabanına ve yapay zeka çıkarımına kadar uzanan 6 katmanlı sağlam boru hattı.
        </p>
      </div>

      {/* Layer selector tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        {ARCHITECTURE_LAYERS.map((layer) => {
          const isSelected = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              onClick={() => setSelectedLayerId(layer.id)}
              className={`p-2.5 rounded-xl text-left transition-all border flex flex-col justify-between ${
                isSelected
                  ? "bg-emerald-500/25 border-emerald-500/50 text-white shadow-md shadow-emerald-500/20"
                  : "bg-[#06140f]/60 border-emerald-500/10 text-slate-400 hover:text-slate-200 hover:bg-[#091f17]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className={isSelected ? "text-emerald-300" : "text-slate-400"}>
                  {layer.stepNumber}
                </span>
                <span className={isSelected ? "text-emerald-400" : "text-slate-400"}>
                  {getLayerIcon(layer.iconName)}
                </span>
              </div>
              <div className="text-[11px] font-bold line-clamp-1">{layer.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Layer Deep Dive Card */}
      <div className="p-4 sm:p-5 rounded-2xl glass-card space-y-4 border border-emerald-500/30">
        {/* Layer Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-emerald-500/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center font-bold">
              {getLayerIcon(activeLayer.iconName)}
            </div>
            <div>
              <div className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wider">
                KATMAN {activeLayer.stepNumber} // {activeLayer.subtitle}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {activeLayer.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 sm:max-w-xs justify-start sm:justify-end">
            {activeLayer.technologies.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {activeLayer.description}
        </p>

        {/* Key Features Bullet List */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono font-bold text-slate-200">
            MİMARİ PRENSİPLER & ÖZELLİKLER:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {activeLayer.keyFeatures.map((feat, fIdx) => (
              <div
                key={fIdx}
                className="flex items-start gap-2 p-2 rounded-lg bg-black/35 border border-emerald-500/10 text-xs text-slate-300"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Data Pipeline Flow Detail (Input -> Processing -> Output) */}
        <div className="p-3.5 rounded-xl bg-[#030906]/90 border border-emerald-500/15 space-y-2.5">
          <div className="text-[10px] font-mono font-semibold text-emerald-400 uppercase tracking-wider">
            VERİ VE İŞLEM AKIŞI (DATA PIPELINE):
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20">
              <span className="text-[9px] font-mono text-emerald-400 block mb-0.5">
                GİRDİ (INPUT)
              </span>
              <span className="text-slate-300 text-[11px]">{activeLayer.flowDetail.input}</span>
            </div>

            <div className="p-2.5 rounded-lg bg-teal-950/30 border border-teal-500/20">
              <span className="text-[9px] font-mono text-teal-400 block mb-0.5">
                İŞLEME (PROCESSING)
              </span>
              <span className="text-slate-300 text-[11px]">{activeLayer.flowDetail.processing}</span>
            </div>

            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20">
              <span className="text-[9px] font-mono text-emerald-400 block mb-0.5">
                ÇIKTI (OUTPUT)
              </span>
              <span className="text-slate-300 text-[11px]">{activeLayer.flowDetail.output}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
