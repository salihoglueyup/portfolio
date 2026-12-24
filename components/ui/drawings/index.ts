import { CarbonTraceDrawing } from "./CarbonTraceDrawing";
import { CyberGuardDrawing } from "./CyberGuardDrawing";
import { PortfolyoDrawing } from "./PortfolyoDrawing";
import { UniverCityDrawing } from "./UniverCityDrawing";
import { UniversiteDrawing } from "./UniversiteDrawing";

/** Gerçek akıştan çizilen sistem çizimleri (proje adı → çizim). Paylaşım görsellerinde kullanılır (shareSvg.ts). */
export const drawings: Partial<Record<string, () => React.ReactNode>> = {
  "cyberguard-ai": CyberGuardDrawing,
  univercity: UniverCityDrawing,
  carbontrace: CarbonTraceDrawing,
  "universite-bilgi-sistemi": UniversiteDrawing,
  portfolyo: PortfolyoDrawing,
};
