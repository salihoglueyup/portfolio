import React from "react";
import { TECH_STACK } from "@/lib/data/techStack";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check } from "lucide-react";

export const TechStack: React.FC = () => {
  return (
    <section id="stack" className="py-24 border-t border-slate-200/70 relative bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="Teknoloji & Araçlar"
          title="Üretim Standardında Teknoloji Yığını"
          description="Rastgele kütüphaneler yerine; tip güvenliği, ölçeklenebilirlik, bellek verimliliği ve uzun vadeli bakım kolaylığı sunan olgun teknolojiler."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl bg-white border border-slate-200/90 p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-semibold text-slate-800">
                          {tech.name}
                        </span>
                      </div>

                      {tech.badgeText && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-700 font-bold">
                          {tech.badgeText}
                        </span>
                      )}
                    </div>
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
