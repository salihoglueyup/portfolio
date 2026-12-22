import type { Locale } from "@/lib/i18n";
import { CarbonTraceDrawing } from "./CarbonTraceDrawing";
import { CyberGuardDrawing } from "./CyberGuardDrawing";
import { PortfolyoDrawing } from "./PortfolyoDrawing";
import { UniverCityDrawing } from "./UniverCityDrawing";
import { UniversiteDrawing } from "./UniversiteDrawing";

/** Gerçek akıştan çizilen sistem çizimleri (proje adı → çizim). Burada olmayan projede temsili çizim kalır. */
export const drawings: Partial<Record<string, (props: { locale: Locale }) => React.ReactNode>> = {
  "cyberguard-ai": CyberGuardDrawing,
  univercity: UniverCityDrawing,
  carbontrace: CarbonTraceDrawing,
  "universite-bilgi-sistemi": UniversiteDrawing,
  portfolyo: PortfolyoDrawing,
};
