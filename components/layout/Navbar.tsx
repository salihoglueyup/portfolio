"use client";

import React, { useState } from "react";
import { SECTIONS, SectionId } from "@/lib/constants";
import {
  Sparkles,
  Menu,
  X,
  Compass,
  Layers,
  FileCode2,
  Cpu,
  Terminal,
  Send,
  Boxes,
  Eye,
  EyeOff,
  Activity,
} from "lucide-react";

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  isUiVisible: boolean;
  onToggleUi: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  isUiVisible,
  onToggleUi,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getSectionIcon = (id: SectionId) => {
    switch (id) {
      case "hero":
        return <Sparkles className="w-3.5 h-3.5" />;
      case "pillars":
        return <Boxes className="w-3.5 h-3.5" />;
      case "architecture":
        return <Layers className="w-3.5 h-3.5" />;
      case "cases":
        return <FileCode2 className="w-3.5 h-3.5" />;
      case "projects":
        return <Compass className="w-3.5 h-3.5" />;
      case "stack":
        return <Cpu className="w-3.5 h-3.5" />;
      case "devops":
        return <Terminal className="w-3.5 h-3.5" />;
      case "contact":
        return <Send className="w-3.5 h-3.5" />;
      default:
        return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 px-4 md:px-6 lg:px-8 flex items-center justify-between bg-[#030706]/85 backdrop-blur-2xl border-b border-emerald-500/15 select-none">
      {/* Brand & System Status */}
      <div className="flex items-center gap-3.5">
        <button
          onClick={() => onSelectSection("hero")}
          className="flex items-center gap-2.5 text-left group transition-transform active:scale-95"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-mono font-bold text-xs shadow-md shadow-emerald-500/20">
            ES
          </div>
          <div>
            <div className="text-xs font-mono font-bold tracking-wider text-slate-100 group-hover:text-emerald-400 transition-colors">
              ENTERPRISE ARCHITECT
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span>CYBER MATRIX HUD</span>
            </div>
          </div>
        </button>
      </div>

      {/* Desktop Navigation Links (All 8 sections) */}
      <nav className="hidden xl:flex items-center gap-1 bg-[#05110d]/70 p-1 rounded-xl border border-emerald-500/15 shadow-inner">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => onSelectSection(section.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-xs shadow-emerald-500/20"
                  : "text-slate-400 hover:text-slate-100 hover:bg-emerald-500/5 border border-transparent"
              }`}
            >
              <span className={isActive ? "text-emerald-400" : "text-slate-400"}>
                {getSectionIcon(section.id)}
              </span>
              <span>{section.shortLabel}</span>
              <span
                className={`text-[9px] font-mono px-1 rounded ${
                  isActive ? "bg-emerald-500/30 text-emerald-200" : "text-slate-400"
                }`}
              >
                {section.index}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Right Actions: 3D View Toggle + Contact CTA */}
      <div className="flex items-center gap-2.5">
        {/* Toggle UI / Focus 3D button */}
        <button
          onClick={onToggleUi}
          title={isUiVisible ? "Paneli gizle (Sadece 3D sahneyi incele)" : "Paneli göster"}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
            !isUiVisible
              ? "bg-emerald-500/25 text-emerald-300 border-emerald-500/50 shadow-xs shadow-emerald-500/30"
              : "bg-[#05110d]/80 text-slate-300 hover:text-white border-emerald-500/20 hover:border-emerald-500/40"
          }`}
        >
          {isUiVisible ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">3D Modu</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="text-emerald-300">HUD Aç</span>
            </>
          )}
        </button>

        {/* Contact CTA */}
        <button
          onClick={() => onSelectSection("contact")}
          className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/30 transition-all border border-emerald-400/30 active:scale-95"
        >
          <Send className="w-3.5 h-3.5" />
          <span>İletişim</span>
        </button>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-lg bg-[#05110d]/80 text-slate-300 hover:text-white border border-emerald-500/20"
          aria-label="Menü"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer / Overlay */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bg-[#030706]/98 backdrop-blur-2xl border-b border-emerald-500/20 p-4 shadow-2xl z-50 max-h-[calc(100vh-64px)] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    onSelectSection(section.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2.5 p-3 rounded-xl text-left transition-all ${
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-[#06140f]/70 text-slate-300 hover:bg-[#091f17] border border-white/5"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs ${
                      isActive ? "bg-emerald-600 text-white" : "bg-black/50 text-slate-400"
                    }`}
                  >
                    {getSectionIcon(section.id)}
                  </div>
                  <div>
                    <div className="text-xs font-semibold">{section.label}</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      HUD 0{section.index}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
