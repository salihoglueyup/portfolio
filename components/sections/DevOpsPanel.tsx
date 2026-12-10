import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import {
  GitCommit,
  CheckCircle2,
  Package,
  UploadCloud,
  Activity,
  ShieldCheck,
  Server,
  ArrowRight,
  Terminal,
} from "lucide-react";

export const DevOpsPanel: React.FC = () => {
  const pipelineSteps = [
    { label: "Git Push / PR", icon: GitCommit },
    { label: "Lint & Typecheck", icon: ShieldCheck },
    { label: "Docker Multi-stage", icon: Package },
    { label: "Zero-Downtime Deploy", icon: UploadCloud },
    { label: "Health & Telemetry", icon: Activity },
  ];

  return (
    <section id="devops" className="py-24 border-t border-slate-200/70 relative bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="DevOps & Platform Engineering"
          title="Üretim Seviyesinde Dağıtım & Dayanıklılık"
          description="Sadece 'localhost'ta çalışan değil; Docker konteynerleri, otomatik CI/CD hatları ve sıfır kesintili dağıtımlarla canlıda ayakta kalan mimariler."
        />

        {/* Visual CI/CD Pipeline Banner */}
        <div className="mb-12 rounded-3xl bg-slate-50 border border-slate-200/90 p-7 sm:p-9 shadow-xs">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-600" />
              <span className="font-mono text-xs font-bold text-slate-700 uppercase tracking-wider">
                Automated CI/CD Pipeline Flow (GitHub Actions)
              </span>
            </div>
            <span className="font-mono text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
              Pipeline: SUCCESS
            </span>
          </div>

          {/* Steps row */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5">
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="relative">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 transition-colors flex flex-col items-center text-center space-y-2 shadow-xs">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      {step.label}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-600 flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> Geçti
                    </span>
                  </div>

                  {idx < pipelineSteps.length - 1 && (
                    <div className="hidden sm:block absolute top-1/2 -right-2.5 -translate-y-1/2 z-10 text-slate-400">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 DevOps Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-7 space-y-4 shadow-xs hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600">
              <Package className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Konteynerizasyon & Docker
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Multi-stage build ile optimize edilmiş &lt;100MB Node/Next imajları. Non-root
              kullanıcı güvenliği, volume izolasyonu ve Docker Compose ile servis
              orkestrasyonu.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <Badge variant="blue" size="sm">Docker Compose</Badge>
              <Badge variant="neutral" size="sm">Multi-Stage</Badge>
              <Badge variant="neutral" size="sm">Resource Limits</Badge>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-7 space-y-4 shadow-xs hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Otomatik CI/CD Kalite Kapısı
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Her Pull Request için otomatik TypeScript tür denetimi, ESLint kuralları ve
              entegrasyon testleri. Hatalı kodun canlıya çıkmasını engelleyen katı branch koruması.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <Badge variant="emerald" size="sm">GitHub Actions</Badge>
              <Badge variant="neutral" size="sm">Strict Types</Badge>
              <Badge variant="neutral" size="sm">Lint Validation</Badge>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-7 space-y-4 shadow-xs hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Sunucu Mimarisi & Canlı İzleme
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Nginx reverse proxy ile SSL yönetimi ve Gzip/Brotli sıkıştırma. PM2 veya Docker
              ile otomatik yeniden başlatma politikaları ve Sentry hata izleme altyapısı.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <Badge variant="indigo" size="sm">Nginx Reverse Proxy</Badge>
              <Badge variant="neutral" size="sm">SSL / Certbot</Badge>
              <Badge variant="neutral" size="sm">Uptime %99.98</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
