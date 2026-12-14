import type { Metadata } from "next";
import { RootShell } from "@/components/layout/RootShell";
import { NotFoundView } from "@/components/views/NotFoundView";
import { profile } from "@/lib/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: "404 | Sayfa bulunamadı · Page not found",
  robots: { index: false },
};

// Hiçbir rotaya uymayan adresler (proxy.ts'in yönlendirdiği bilinmeyen proje ve yazılar dahil).
// İki kök düzen olduğu için kendi <html>'ini kurar; başlık ve alt bilgi sitenin geri kalanıyla aynı.
export default function GlobalNotFound() {
  return (
    <RootShell locale="tr">
      <NotFoundView locale="tr" english />
    </RootShell>
  );
}
