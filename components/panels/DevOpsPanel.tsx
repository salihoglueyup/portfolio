"use client";

import React from "react";
import {
  GitCommit,
  CheckCircle2,
  Package,
  UploadCloud,
  Activity,
  ShieldCheck,
  Server,
  Terminal,
} from "lucide-react";

export const DevOpsPanel: React.FC = () => {
  const pipelineSteps = [
    { label: "Git Push / PR", icon: GitCommit, status: "passed", time: "0.2s" },
    { label: "Lint & Typecheck", icon: ShieldCheck, status: "passed", time: "18s" },
    { label: "Docker Multi-stage", icon: Package, status: "passed", time: "42s" },
    { label: "Zero-Downtime Deploy", icon: UploadCloud, status: "passed", time: "12s" },
    { label: "Health & Telemetry", icon: Activity, status: "live", time: "99.98%" },
  ];

  const devopsPillars = [
    {
      title: "Docker Orkestrasyonu & İzolasyon",
      icon: Package,
      points: [
        "Multi-stage Dockerfile ile üretim imaj boyutunda %65 küçülme",
        "Docker Compose ile servis izolasyonu (App, DB, Redis, Worker)",
        "Non-root kullanıcı çalıştırma ile güvenli konteyner sandbox",
        "Kaynak sınırlamaları (CPU/Memory limits) ile çökme koruması",
      ],
    },
    {
      title: "Nginx Reverse Proxy & Güvenlik",
      icon: ShieldCheck,
      points: [
        "Otomatik Let's Encrypt / Certbot SSL yenileme döngüsü",
        "Rate limiting ile API endpoint'lerine brute-force koruması",
        "Sıkı HTTP güvenlik başlıkları (HSTS, CSP, X-Frame-Options)",
        "Gzip & Brotli sıkıştırma ile bant genişliği tasarrufu",
      ],
    },
    {
      title: "Gözlemlenebilirlik & Sağlık Denetimi",
      icon: Server,
      points: [
        "/api/health endpoint'i ile DB, Redis ve servis liveness kontrolleri",
        "Uptime robotları ile 60 saniyede bir kesinti denetimi",
        "Yapılandırılmış JSON log formatı ile merkezi hata ayıklama",
        "Hata durumunda otomatik yeniden başlatma (restart policies)",
      ],
    },
  ];

  return (
    <div className="space-y-5">
      <div className="max-w-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Üretim Seviyesinde Dağıtım & Platform
        </h2>
        <p className="text-xs text-slate-300 mt-0.5">
          Otomatik CI/CD hatları, Docker konteynerleri ve sıfır kesintiyle canlıda ayakta kalan mimariler.
        </p>
      </div>

      {/* Visual Pipeline Flow */}
      <div className="p-4 rounded-xl glass-card space-y-3 border border-emerald-500/25">
        <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-[11px] font-bold text-slate-200 uppercase tracking-wider">
              AUTOMATED CI/CD PIPELINE FLOW (GITHUB ACTIONS)
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[9px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>BUILD: SUCCESS</span>
          </div>
        </div>

        {/* Steps row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {pipelineSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className="p-2.5 rounded-lg bg-[#030906]/80 border border-emerald-500/10 flex flex-col items-center text-center space-y-1"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] font-bold text-slate-200">
                  {step.label}
                </span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded">
                  {step.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 DevOps Platform Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {devopsPillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-xl glass-card flex flex-col justify-between space-y-3 group hover:border-emerald-500/40"
            >
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {pillar.title}
                </h3>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-emerald-500/10 text-xs text-slate-300">
                {pillar.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-[11px] leading-relaxed">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
