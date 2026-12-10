"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Scene3D } from "@/components/3d/Scene3D";
import { Navbar } from "@/components/layout/Navbar";
import { BottomBar } from "@/components/layout/BottomBar";
import { ContentPanel } from "@/components/panels/ContentPanel";
import { HeroPanel } from "@/components/panels/HeroPanel";
import { PillarsPanel } from "@/components/panels/PillarsPanel";
import { ArchitecturePanel } from "@/components/panels/ArchitecturePanel";
import { CasesPanel } from "@/components/panels/CasesPanel";
import { ProjectsPanel } from "@/components/panels/ProjectsPanel";
import { TechStackPanel } from "@/components/panels/TechStackPanel";
import { DevOpsPanel } from "@/components/panels/DevOpsPanel";
import { ContactPanel } from "@/components/panels/ContactPanel";
import { SECTIONS, SectionId } from "@/lib/constants";
import { Eye } from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [isUiVisible, setIsUiVisible] = useState<boolean>(true);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Keyboard navigation handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't trigger shortcuts when user is typing in form inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"
      ) {
        return;
      }

      const currentIndex = SECTIONS.findIndex((s) => s.id === activeSection);

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = (currentIndex + 1) % SECTIONS.length;
        setActiveSection(SECTIONS[nextIdx].id);
        if (!isUiVisible) setIsUiVisible(true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = (currentIndex - 1 + SECTIONS.length) % SECTIONS.length;
        setActiveSection(SECTIONS[prevIdx].id);
        if (!isUiVisible) setIsUiVisible(true);
      } else if (e.key >= "1" && e.key <= "8") {
        const targetIndex = parseInt(e.key, 10) - 1;
        if (targetIndex >= 0 && targetIndex < SECTIONS.length) {
          e.preventDefault();
          setActiveSection(SECTIONS[targetIndex].id);
          if (!isUiVisible) setIsUiVisible(true);
        }
      } else if (e.key === "Escape") {
        if (!isUiVisible) {
          setIsUiVisible(true);
        } else {
          setActiveSection("hero");
        }
      } else if (e.key.toLowerCase() === "h") {
        setIsUiVisible((prev) => !prev);
      }
    },
    [activeSection, isUiVisible]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const renderActivePanelContent = () => {
    switch (activeSection) {
      case "hero":
        return <HeroPanel onNavigate={setActiveSection} />;
      case "pillars":
        return <PillarsPanel />;
      case "architecture":
        return <ArchitecturePanel />;
      case "cases":
        return <CasesPanel />;
      case "projects":
        return <ProjectsPanel />;
      case "stack":
        return <TechStackPanel />;
      case "devops":
        return <DevOpsPanel />;
      case "contact":
        return <ContactPanel />;
      default:
        return <HeroPanel onNavigate={setActiveSection} />;
    }
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#030706] text-slate-100 select-none md:select-auto">
      {/* 1. Global Full-Screen 3D Scene */}
      <Scene3D activeSection={activeSection} />

      {/* 2. Top Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isUiVisible={isUiVisible}
        onToggleUi={() => setIsUiVisible(!isUiVisible)}
      />

      {/* 3. Floating Content Panel (Visible when isUiVisible is true) */}
      {isUiVisible ? (
        <ContentPanel
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          isExpanded={isExpanded}
          onToggleExpand={() => setIsExpanded(!isExpanded)}
        >
          {renderActivePanelContent()}
        </ContentPanel>
      ) : (
        /* Floating mini badge when panel is hidden, inviting user to reopen or explore */
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
          <button
            onClick={() => setIsUiVisible(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#05110d]/90 text-emerald-300 hover:text-white border border-emerald-500/30 backdrop-blur-xl shadow-2xl text-xs font-mono transition-transform hover:scale-105 active:scale-95"
          >
            <Eye className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>HUD Paneli Aç [H] veya Bir Bölüm Seç</span>
          </button>
        </div>
      )}

      {/* 4. Bottom Information & Pager Bar */}
      <BottomBar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />
    </main>
  );
}
