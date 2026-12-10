"use client";

import React from "react";
import { SECTIONS, SectionId } from "@/lib/constants";
import { Mail, ChevronLeft, ChevronRight, Activity } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

interface BottomBarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const currentIndex = SECTIONS.findIndex((s) => s.id === activeSection);
  const currentSection = SECTIONS[currentIndex] || SECTIONS[0];

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + SECTIONS.length) % SECTIONS.length;
    onSelectSection(SECTIONS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % SECTIONS.length;
    onSelectSection(SECTIONS[nextIdx].id);
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 h-11 px-3 md:px-6 flex items-center justify-between bg-[#030706]/90 backdrop-blur-xl border-t border-emerald-500/15 select-none text-[11px] font-mono text-slate-400">
      {/* Left: Active section badge & Quick Pager */}
      <div className="flex items-center gap-2 md:gap-3">
        <div className="flex items-center gap-1 bg-[#05110d]/80 px-2 py-0.5 rounded border border-emerald-500/20">
          <button
            onClick={handlePrev}
            className="hover:text-emerald-400 transition-colors p-0.5 text-slate-400"
            title="Önceki bölüm (Sol Ok)"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-emerald-400 font-semibold px-1">
            0{currentSection.index}/0{SECTIONS.length}
          </span>
          <button
            onClick={handleNext}
            className="hover:text-emerald-400 transition-colors p-0.5 text-slate-400"
            title="Sonraki bölüm (Sağ Ok)"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span className="text-slate-400">AKTİF MODÜL:</span>
          <span className="text-emerald-200 font-sans font-semibold">{currentSection.label}</span>
        </div>
      </div>

      {/* Center: Keyboard & Mouse tips */}
      <div className="hidden lg:flex items-center gap-2 text-slate-400">
        <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px]">
          [← / →]
        </span>
        <span className="text-[10px]">Geçiş</span>
        <span className="text-emerald-900">•</span>
        <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px]">
          [1-8]
        </span>
        <span className="text-[10px]">Bölüm</span>
        <span className="text-emerald-900">•</span>
        <span className="text-[10px] text-emerald-400 font-medium">🖱️ Tıkla & Sürükle = 360° Matrix</span>
      </div>

      {/* Right: Social & Availability Status */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded hover:bg-emerald-500/15 text-slate-400 hover:text-emerald-300 transition-colors"
            title="GitHub"
          >
            <GithubIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded hover:bg-emerald-500/15 text-slate-400 hover:text-emerald-300 transition-colors"
            title="LinkedIn"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href="mailto:contact@enterprise.architect"
            className="p-1 rounded hover:bg-emerald-500/15 text-slate-400 hover:text-emerald-300 transition-colors"
            title="E-posta"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-1.5 bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>PROJELERE AÇIK</span>
        </div>
      </div>
    </footer>
  );
};
