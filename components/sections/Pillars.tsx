import React from "react";
import { PILLARS } from "@/lib/data/pillars";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Building2, Layers, BrainCircuit, Container, ArrowUpRight } from "lucide-react";

export const Pillars: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Building2":
        return <Building2 className="w-6 h-6 text-blue-600" />;
      case "Layers":
        return <Layers className="w-6 h-6 text-indigo-600" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-6 h-6 text-indigo-600" />;
      case "Container":
        return <Container className="w-6 h-6 text-emerald-600" />;
      default:
        return <Building2 className="w-6 h-6 text-blue-600" />;
    }
  };

  const getIconBg = (accent: string) => {
    switch (accent) {
      case "blue":
        return "bg-blue-50 border-blue-200/70";
      case "indigo":
        return "bg-indigo-50 border-indigo-200/70";
      case "emerald":
        return "bg-emerald-50 border-emerald-200/70";
      default:
        return "bg-slate-50 border-slate-200/70";
    }
  };

  return (
    <section id="uzmanlik" className="py-24 border-t border-slate-200/70 relative bg-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="Uzmanlık Alanları"
          title="Kurumsal Sistemlerin 4 Temel Taşı"
          description="Arayüz tasarımından veri modeline, asenkron yapay zeka ajanlarından sunucu konteynerizasyonuna kadar eksiksiz mühendislik mimarisi."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className={`${pillar.colSpan} relative rounded-3xl bg-white border border-slate-200/80 p-7 sm:p-9 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                {/* Header: Icon & Title */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-13 h-13 rounded-2xl border flex items-center justify-center transition-transform group-hover:scale-105 ${getIconBg(
                      pillar.accentColor
                    )}`}
                  >
                    {getIcon(pillar.iconName)}
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">
                    Pillar
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                  {pillar.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 font-normal">
                  {pillar.description}
                </p>
              </div>

              {/* Skills Tags */}
              <div className="pt-5 border-t border-slate-100">
                <div className="text-xs font-mono font-semibold text-slate-400 mb-3">
                  Temel Standartlar & Kütüphaneler:
                </div>
                <div className="flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant={
                        pillar.accentColor === "emerald"
                          ? "emerald"
                          : pillar.accentColor === "indigo"
                          ? "indigo"
                          : "blue"
                      }
                      size="sm"
                    >
                      {skill}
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
