"use client";

import React, { useState } from "react";
import { ARCHITECTURE_LAYERS } from "@/lib/data/architecture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import {
  Monitor,
  ShieldCheck,
  GitBranch,
  BrainCircuit,
  Database,
  Server,
  ArrowRight,
  CheckCircle2,
  Terminal,
} from "lucide-react";

export const ArchExplorer: React.FC = () => {
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const activeLayer = ARCHITECTURE_LAYERS[activeLayerIndex];

  const getLayerIcon = (iconName: string, isActive: boolean) => {
    const iconClass = `w-5 h-5 ${isActive ? "text-blue-600" : "text-slate-500"}`;
    switch (iconName) {
      case "Monitor":
        return <Monitor className={iconClass} />;
      case "ShieldCheck":
        return <ShieldCheck className={iconClass} />;
      case "GitBranch":
        return <GitBranch className={iconClass} />;
      case "BrainCircuit":
        return <BrainCircuit className={iconClass} />;
      case "Database":
        return <Database className={iconClass} />;
      case "Server":
        return <Server className={iconClass} />;
      default:
        return <Server className={iconClass} />;
    }
  };

  return (
    <section id="mimari" className="py-24 border-t border-slate-200/70 bg-[#f8fafc] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="İnteraktif Sistem Mimarisi"
          title="Uçtan Uca Kurumsal Veri & İşlem Akışı"
          description="Bir isteğin kullanıcı tarayıcısından başlayıp güvenlik, asenkron kuyruk, yapay zeka ve veritabanı katmanlarından geçerek sunucu altyapısına ulaşma yolculuğu."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Layer Navigation */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
              Mimari Katmanları (İncelemek için seçin)
            </div>

            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const isActive = index === activeLayerIndex;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayerIndex(index)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between group shadow-xs ${
                    isActive
                      ? "bg-blue-50/80 border-blue-300 shadow-md shadow-blue-500/5 text-blue-950"
                      : "bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs px-2.5 py-1 rounded-lg ${
                        isActive
                          ? "bg-blue-600 text-white font-bold"
                          : "bg-slate-100 text-slate-600 font-medium"
                      }`}
                    >
                      {layer.stepNumber}
                    </span>

                    <div className="flex items-center gap-2.5">
                      {getLayerIcon(layer.iconName, isActive)}
                      <span
                        className={`text-sm font-bold tracking-tight transition-colors ${
                          isActive ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"
                        }`}
                      >
                        {layer.title}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isActive
                        ? "text-blue-600 translate-x-1"
                        : "text-slate-400 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Layer Deep Dive Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 sm:p-9 space-y-6 shadow-xl shadow-slate-200/40 relative overflow-hidden">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500" />

              {/* Layer Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-blue-600 font-semibold mb-1">
                    <span>KATMAN {activeLayer.stepNumber}</span>
                    <span>•</span>
                    <span className="text-slate-500">{activeLayer.subtitle}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    {activeLayer.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeLayer.technologies.map((tech) => (
                    <Badge key={tech} variant="blue" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Architectural Description */}
              <p className="text-slate-600 text-base leading-relaxed font-normal">
                {activeLayer.description}
              </p>

              {/* Key Features List */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider">
                  Temel Mimari Yetenekler & Kararlar:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeLayer.keyFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Flow Pipeline Box */}
              <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-700 pb-2.5 border-b border-slate-200 font-semibold">
                  <Terminal className="w-4 h-4 text-blue-600" />
                  <span>İşlem & Veri Hattı (Data Pipeline Flow)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 font-semibold block mb-1">Girdi (Input):</span>
                    <span className="text-slate-800 font-sans font-medium">{activeLayer.flowDetail.input}</span>
                  </div>
                  <div>
                    <span className="text-blue-700 font-semibold block mb-1">İşleme (Engine):</span>
                    <span className="text-slate-800 font-sans font-medium">{activeLayer.flowDetail.processing}</span>
                  </div>
                  <div>
                    <span className="text-emerald-700 font-semibold block mb-1">Çıktı (Output):</span>
                    <span className="text-slate-800 font-sans font-medium">{activeLayer.flowDetail.output}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
