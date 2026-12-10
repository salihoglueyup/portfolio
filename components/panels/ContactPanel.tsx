"use client";

import React, { useState } from "react";
import { Mail, Clock, Send, CheckCircle2, Shield, Copy, Check } from "lucide-react";

export const ContactPanel: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "Enterprise SaaS & Mimari",
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactEmail = "eyup.developer@enterprise.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
    }, 900);
  };

  return (
    <div className="space-y-5">
      <div className="max-w-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Kurumsal Projenizi Birlikte İnşa Edelim
        </h2>
        <p className="text-xs text-slate-300 mt-0.5">
          Yeni bir SaaS platformu, AI entegrasyonu veya mevcut sisteminizi ölçekleme ihtiyacı için doğrudan iletişime geçebilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Direct Info & Guarantees */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-4 rounded-xl glass-card space-y-3">
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>YENİ PROJELERE AÇIK / AVAILABLE</span>
            </div>

            <h3 className="text-sm font-bold text-white">
              Mühendislik & Çözüm Danışmanlığı
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed">
              Karmaşık iş süreçlerinizi analiz etmek, uygun teknoloji mimarisini kurgulamak veya darboğazları gidermek için iletişime geçin.
            </p>

            {/* Email card */}
            <div className="p-2.5 rounded-xl bg-[#030906]/90 border border-emerald-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div className="truncate text-xs font-mono text-slate-200">
                  {contactEmail}
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-300 transition-colors shrink-0 ml-1.5"
                title="E-postayı kopyala"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-emerald-500/10 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px]">Yanıt: 24 saat içinde doğrudan dönüş</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px]">Gizlilik: Talep halinde NDA imzalanır</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7">
          <div className="p-4 sm:p-5 rounded-xl glass-card space-y-3">
            {isSubmitted ? (
              <div className="py-6 text-center space-y-2.5">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white">Mesajınız Alındı!</h4>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Talebiniz başarıyla iletildi. En geç 24 saat içinde e-posta adresiniz üzerinden geri dönüş sağlayacağım.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 px-3 py-1 rounded-lg bg-emerald-500/20 text-xs text-emerald-300 hover:bg-emerald-500/30 transition-colors"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-mono text-emerald-400/90 mb-1">
                      AD SOYAD *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Adınız Soyadınız"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-emerald-500/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-emerald-400/90 mb-1">
                      E-POSTA *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="ornek@sirket.com"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-emerald-500/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-mono text-emerald-400/90 mb-1">
                      ŞİRKET / ORGANİZASYON
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Şirketiniz (Opsiyonel)"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-emerald-500/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-emerald-400/90 mb-1">
                      KONU / İHTİYAÇ
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-emerald-500/20 text-xs text-white focus:outline-hidden focus:border-emerald-500/60 transition-colors"
                    >
                      <option value="Enterprise SaaS & Mimari">
                        Enterprise SaaS & Mimari
                      </option>
                      <option value="Yapay Zeka & RAG Sistemleri">
                        Yapay Zeka & RAG Sistemleri
                      </option>
                      <option value="DevOps & Platform Otomasyonu">
                        DevOps & Platform Otomasyonu
                      </option>
                      <option value="Mevcut Sistem Denetimi / Refactor">
                        Mevcut Sistem Denetimi / Refactor
                      </option>
                      <option value="Diğer Danışmanlık">Diğer Danışmanlık</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-emerald-400/90 mb-1">
                    PROJE DETAYLARI VEYA MESAJINIZ *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Projenizin kapsamı veya çözmek istediğiniz problem..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-emerald-500/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500/60 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs sm:text-sm shadow-md shadow-emerald-600/30 transition-all border border-emerald-400/30 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {isSubmitting ? "İletiliyor..." : "Mesajı Güvenli Gönder"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
