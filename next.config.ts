import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { enRedirects } from "./lib/data/adresler";

// Tarayıcıya verilen temel güvenlik kuralları
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  // script-src yok: Next.js'in satır içi betikleri her sayfada nonce ister, bu da statik sayfaları
  // dinamik yapar. Bunun dışındaki kısıtlar burada. (HSTS'yi Vercel zaten gönderiyor.)
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
  },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()",
  },
  // Başka bir sitenin açtığı pencere bu sayfaya erişemez.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // İki dilin ayrı kök düzeni olduğu için eşleşmeyen adreslere ortak 404 gerekir.
  experimental: { globalNotFound: true },
  headers: async () => [
    { source: "/:path*", headers: securityHeaders },
    // Giriş sahnesi: dosyalar değişince klasörün sürümü de değişir (public/sahne/v1), bu yüzden uzun saklanabilir
    { source: "/sahne/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
  ],
  // İngilizce yazı ve projelerin eski (Türkçe adlı) adresleri
  redirects: async () => enRedirects(),
  // Sayfaların Markdown sürümü: /projeler/x.md → app/md/[...path]
  rewrites: async () => [
    { source: "/:a.md", destination: "/md/:a" },
    { source: "/:a/:b.md", destination: "/md/:a/:b" },
    { source: "/:a/:b/:c.md", destination: "/md/:a/:b/:c" },
  ],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Eklenti adı metin olarak verilmeli: Turbopack fonksiyon kabul etmiyor.
const withMDX = createMDX({
  options: {
    // remark-gfm: tablolar ve üstü çizili metin
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    rehypePlugins: [
      // Başlıklara kimlik ve bağlantı (içindekiler bu kimlikleri kullanır)
      "rehype-slug",
      ["rehype-autolink-headings", { behavior: "wrap", properties: { className: ["heading-link"] } }],
      // Kod renklendirme build sırasında; tarayıcıya ek JS gitmez.
      ["rehype-pretty-code", { theme: { dark: "github-dark-high-contrast", light: "github-light-high-contrast" }, keepBackground: false }],
    ],
  },
});

export default withMDX(nextConfig);
