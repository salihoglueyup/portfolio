"use client";

import React from "react";
import { HERO_METRICS, SYSTEM_STATUSES } from "@/lib/data/metrics";
import { SectionId } from "@/lib/constants";
import {
  ArrowRight,
  Layers,
  Server,
  Activity,
  Terminal,
} from "lucide-react";

interface HeroPanelProps {
  onNavigate: (section: SectionId) => void;
}

export const HeroPanel: React.FC<HeroPanelProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      {/* Top Value Prop Banner */}
      <div className="space-y-3.5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>PRODUCTION-GRADE ENTERPRISE ENGINEERING</span>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Karmaşık Kurumsal Süreçleri{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
            Ölçeklenebilir Sistemlere
          </span>{" "}
          Dönüştürüyorum.
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Çok kiracılı (multi-tenant) SaaS platformları, kurumsal Full-Stack mühendislik,
          DevOps altyapıları ve uygulamalı yapay zeka (RAG & Agent) sistemleri tasarlayıp
          üretime alıyorum.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            onClick={() => onNavigate("cases")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-emerald-600/30 transition-all border border-emerald-400/40 active:scale-95 group"
          >
            <span>Vaka Analizlerini Gör</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate("architecture")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-200 hover:text-white text-xs sm:text-sm font-semibold transition-all border border-emerald-500/35 active:scale-95"
          >
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>Sistem Mimarisi (6 Katman)</span>
          </button>

          <button
            onClick={() => onNavigate("contact")}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#06140f]/80 hover:bg-[#0a231b] text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-all border border-emerald-500/20"
          >
            <span>İletişime Geç</span>
          </button>
        </div>
      </div>

      {/* 4 Core Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {HERO_METRICS.map((metric, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl glass-card relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-12 h-12 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/15 transition-colors" />
            <div className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-emerald-200 font-mono tracking-tight">
              {metric.value}
            </div>
            <div className="text-[11px] font-semibold text-slate-200 mt-0.5">
              {metric.label}
            </div>
            {metric.subtext && (
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                {metric.subtext}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Live System Health Ticker */}
      <div className="p-3.5 rounded-xl glass-card border border-emerald-500/20 space-y-2.5">
        <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200">
            <Server className="w-3.5 h-3.5 text-emerald-400" />
            <span>LIVE SYSTEM TELEMETRY & HEALTH</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>TÜM SERVİSLER OPERASYONEL</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SYSTEM_STATUSES.slice(0, 3).map((st, i) => (
            <div
              key={i}
              className="p-2.5 rounded-lg bg-black/40 border border-emerald-500/10 flex items-start justify-between text-xs"
            >
              <div>
                <div className="font-medium text-slate-200 text-xs">{st.service}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  {st.detail}
                </div>
              </div>
              {st.latency && (
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/25">
                  {st.latency}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
