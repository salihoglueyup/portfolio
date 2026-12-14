import { NextResponse, type NextRequest } from "next/server";
import known from "@/lib/generated/yollar.json";

// Bilinmeyen proje, yazı ve hizmet adreslerine gerçek 404. Cache Components ile sayfa içindeki
// notFound() akış başladıktan sonra çalıştığından durum kodu 200 kalıyordu (noindex ile).
const paths = new Set<string>(known);

export const config = {
  matcher: [
    "/projeler/:slug",
    "/yazilar/:slug",
    "/hizmetler/:slug",
    "/en/projects/:slug",
    "/en/blog/:slug",
    "/en/services/:slug",
  ],
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // .md sürümleri kendi 404'ünü verir
  // Taslak önizlemesinde (SHOW_DRAFTS=1) liste dışı yazılar da açılır.
  if (pathname.endsWith(".md") || paths.has(pathname) || process.env.SHOW_DRAFTS === "1") return NextResponse.next();
  return NextResponse.rewrite(new URL("/_bulunamadi", request.url));
}
