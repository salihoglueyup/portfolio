"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusDot } from "@/components/ui/StatusDot";
import { Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "Enterprise SaaS & Mimari",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        subject: "Enterprise SaaS & Mimari",
        message: "",
      });
    }, 1000);
  };

  return (
    <section id="iletisim" className="py-24 border-t border-slate-200/70 relative bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="İletişim & Danışmanlık"
          title="Kurumsal Projenizi Birlikte İnşa Edelim"
          description="Yeni bir SaaS platformu, yapay zeka entegrasyonu veya mevcut sisteminizi ölçekleme ihtiyacı için doğrudan iletişime geçebilirsiniz."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & Availability */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-8 space-y-6 shadow-xs">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold w-fit">
                <StatusDot status="operational" size="sm" />
                <span>Yeni Projelere Açık / Available</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                Mühendislik & Çözüm Danışmanlığı
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Karmaşık iş süreçlerinizi analiz etmek, uygun teknoloji mimarisini kurgulamak
                veya sisteminizi üretime taşımak için görüşme talep edebilirsiniz.
              </p>

              <div className="pt-5 border-t border-slate-100 space-y-4 text-sm text-slate-700">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono font-medium">E-Posta</div>
                    <a
                      href="mailto:contact@example.com"
                      className="text-slate-800 hover:text-blue-600 transition-colors font-semibold"
                    >
                      contact@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono font-medium">Yanıt Süresi</div>
                    <span className="text-slate-800 font-semibold">Genellikle 24 saat içinde</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Consultation Badge */}
            <div className="p-7 rounded-3xl bg-blue-50/80 border border-blue-200/80 space-y-2">
              <div className="text-xs font-mono text-blue-800 uppercase tracking-wider font-bold">
                Kurumsal Keşif Görüşmesi
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                Mevcut yazılım mimarinizin incelenmesi (code review), veritabanı optimizasyonu
                veya AI yol haritası için 30 dakikalık keşif toplantısı planlayabilirsiniz.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-xs">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Mesajınız Başarıyla Alındı
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    İletişim talebiniz kaydedildi. Paylaştığınız bilgiler doğrultusunda en kısa
                    sürede sizinle irtibata geçilecektir.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-sm font-semibold text-slate-800 transition-colors"
                  >
                    Yeni Mesaj Gönder
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-700 font-semibold">
                        Adınız & Soyadınız *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Örn: Ahmet Yılmaz"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors placeholder:text-slate-400 font-normal"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-700 font-semibold">
                        Kurumsal E-Posta *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ahmet@sirketiniz.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors placeholder:text-slate-400 font-normal"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-700 font-semibold">
                        Şirket / Organizasyon
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Örn: Teknoloji A.Ş."
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors placeholder:text-slate-400 font-normal"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-700 font-semibold">
                        Görüşme Konusu *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors font-medium"
                      >
                        <option value="Enterprise SaaS & Mimari">Enterprise SaaS & Mimari</option>
                        <option value="AI Otomasyon & RAG Çözümleri">AI Otomasyon & RAG Çözümleri</option>
                        <option value="Full-Stack Web Geliştirme">Full-Stack Web Geliştirme</option>
                        <option value="DevOps & Docker Altyapısı">DevOps & Docker Altyapısı</option>
                        <option value="Genel İstişare & Danışmanlık">Genel İstişare & Danışmanlık</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-700 font-semibold">
                      Proje Detayı & Mesajınız *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Projenizin hedefleri veya ihtiyaç duyduğunuz çözümler hakkında kısaca bahsedin..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors placeholder:text-slate-400 resize-none font-normal"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 active:scale-98"
                  >
                    {isSubmitting ? (
                      <span className="font-mono text-xs">Gönderiliyor...</span>
                    ) : (
                      <>
                        <span>Teklif & İletişim Talebi Gönder</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
