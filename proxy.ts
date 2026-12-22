import { NextResponse, type NextRequest } from "next/server";
import known from "@/lib/generated/yollar.json";
import { EN_STATIC_PATHS } from "@/lib/data/adresler";

// Bilinmeyen proje, yazı ve hizmet adreslerine gerçek 404. Cache Components ile sayfa içindeki
// notFound() akış başladıktan sonra çalıştığından durum kodu 200 kalıyordu (noindex ile).
// İngilizce sitede bilinmeyen her adres İngilizce 404 sayfasını alır (app/(en)/en/sayfa-yok).
const paths = new Set<string>([...known, ...EN_STATIC_PATHS]);
const EN_404 = "/en/sayfa-yok";

export const config = {
  matcher: [
    "/projeler/:slug",
    "/yazilar/:slug",
    "/hizmetler/:slug",
    // İngilizce sitenin tamamı; Next'in kendi dosyaları hariç
    "/en/:path((?!_next/).+)",
  ],
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // .md sürümleri kendi 404'ünü verir; paylaşım görselleri ve simgeler kendi rotalarındadır.
  // Taslak önizlemesinde (SHOW_DRAFTS=1) liste dışı yazılar da açılır.
  if (
    paths.has(pathname) ||
    pathname.endsWith(".md") ||
    /\/opengraph-image-[a-z0-9]+$/.test(pathname) ||
    pathname === EN_404 ||
    process.env.SHOW_DRAFTS === "1"
  )
    return NextResponse.next();

  if (!pathname.startsWith("/en/")) return NextResponse.rewrite(new URL("/_bulunamadi", request.url));

  // Sayfa içi geçişte (RSC isteği) yalnızca içerik gerekir; durum kodu önemsizdir.
  const notFound = new URL(EN_404, request.url);
  if (request.headers.has("rsc")) return NextResponse.rewrite(notFound);
  // Yeniden yazma durum kodunu değiştiremediği için hazır İngilizce 404 sayfası alınıp 404 ile döner.
  const page = await fetch(notFound, { headers: { accept: "text/html" } }).catch(() => undefined);
  if (!page?.ok) return NextResponse.rewrite(notFound);
  return new NextResponse(page.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "no-store" },
  });
}
