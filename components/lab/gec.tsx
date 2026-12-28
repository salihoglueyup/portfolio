"use client";

// Yazılara gömülen araçlar. mdx-components.tsx her yazı ve proje sayfasında yüklendiği için araçların kodu
// burada ayrılır: yalnızca aracı gösteren sayfa indirir. Sunucu yine tam HTML üretir (docs/performans.md).
import dynamic from "next/dynamic";

export const LeakDemo = dynamic(() => import("./LeakDemo").then((m) => m.LeakDemo));
export const BellekHesap = dynamic(() => import("./BellekHesap").then((m) => m.BellekHesap));
export const KaynakDemo = dynamic(() => import("./KaynakDemo").then((m) => m.KaynakDemo));
export const OtomasyonHesapFormu = dynamic(() => import("./OtomasyonHesapFormu").then((m) => m.OtomasyonHesapFormu));
export const IlkIsFormu = dynamic(() => import("./IlkIsFormu").then((m) => m.IlkIsFormu));
