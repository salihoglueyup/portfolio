"use client";

import React from "react";
import { SECTIONS, SectionId } from "@/lib/constants";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Radio } from "lucide-react";

interface ContentPanelProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  children: React.ReactNode;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export const ContentPanel: React.FC<ContentPanelProps> = ({
  activeSection,
  onSelectSection,
  children,
  isExpanded,
  onToggleExpand,
}) => {
  const currentIndex = SECTIONS.findIndex((s) => s.id === activeSection);
  const currentSection = SECTIONS[currentIndex] || SECTIONS[0];
  const prevSection = SECTIONS[(currentIndex - 1 + SECTIONS.length) % SECTIONS.length];
  const nextSection = SECTIONS[(currentIndex + 1) % SECTIONS.length];

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center p-3 sm:p-5 md:p-6 pt-20 pb-14">
      {/* Sleek Minimalist Floating HUD Console */}
      <div
        className={`pointer-events-auto w-full transition-all duration-300 flex flex-col glass-hud rounded-2xl md:rounded-3xl border border-emerald-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden ${
          isExpanded
            ? "max-w-5xl h-[calc(100vh-140px)]"
            : "max-w-2xl lg:max-w-3xl h-[calc(100vh-160px)]"
        }`}
      >
        {/* HUD Top Bar */}
        <div className="px-4 sm:px-5 py-3 bg-[#030906]/90 border-b border-emerald-500/15 flex items-center justify-between select-none">
          {/* Section Breadcrumb & HUD Tag */}
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold tracking-wider">
              <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
              <span>HUD [0{currentSection.index}]</span>
            </span>
            <div className="h-3 w-[1px] bg-emerald-500/20" />
            <h1 className="text-xs sm:text-sm font-bold text-slate-100 flex items-center gap-2">
              <span className="text-emerald-400 font-mono">/</span>
              <span>{currentSection.label}</span>
              <span className="hidden sm:inline text-[11px] text-slate-400 font-normal">
                ({currentSection.badge})
              </span>
            </h1>
          </div>

          {/* Quick Expand Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleExpand}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-300 transition-colors border border-transparent hover:border-emerald-500/20"
              title={isExpanded ? "Normal HUD boyutu" : "Genişletilmiş HUD"}
            >
              {isExpanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* HUD Scrollable Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6">
          <div className="animate-in fade-in zoom-in-95 duration-250">
            {children}
          </div>
        </div>

        {/* HUD Bottom Pager */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#030906]/95 border-t border-emerald-500/15 flex items-center justify-between text-xs select-none">
          <button
            onClick={() => onSelectSection(prevSection.id)}
            className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors group text-xs"
          >
            <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform text-emerald-400" />
            <span className="font-mono text-[10px] hidden sm:inline text-slate-400">
              [Önceki]
            </span>
            <span className="font-medium text-xs">{prevSection.shortLabel}</span>
          </button>

          {/* Minimalist HUD Step Dots */}
          <div className="flex items-center gap-1.5">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => onSelectSection(sec.id)}
                title={`${sec.index}. ${sec.label}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSection === sec.id
                    ? "w-5 bg-emerald-400 shadow-xs shadow-emerald-400/80"
                    : "w-1.5 bg-emerald-950/60 border border-emerald-500/20 hover:bg-emerald-500/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => onSelectSection(nextSection.id)}
            className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors group text-xs"
          >
            <span className="font-medium text-xs">{nextSection.shortLabel}</span>
            <span className="font-mono text-[10px] hidden sm:inline text-slate-400">
              [Sonraki]
            </span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-emerald-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
