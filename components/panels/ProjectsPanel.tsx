"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/lib/data/projects";
import { ExternalLink, Zap } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export const ProjectsPanel: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Enterprise SaaS", "Applied AI", "Full-Stack", "DevOps"];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Seçkin Kurumsal Projeler
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Üretim ortamında çalışan, test edilmiş ve kurumsal standartlara uygun sistemler.
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-1 bg-[#05110d]/80 p-1 rounded-xl border border-emerald-500/15">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-0.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat === "All" ? "Tümü (6)" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="p-4 rounded-xl glass-card flex flex-col justify-between group hover:border-emerald-500/40 relative overflow-hidden"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  {project.category}
                </span>

                <div className="flex items-center gap-1.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded-md text-slate-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors"
                      title="Kaynak Kod"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      className="p-1 rounded-md text-slate-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors"
                      title="Canlı Önizleme"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                {project.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-emerald-500/10 space-y-2">
              {project.metrics && (
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                  <Zap className="w-3 h-3 shrink-0" />
                  <span className="line-clamp-1">{project.metrics}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-1">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5"
                  >
                    {tag}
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
