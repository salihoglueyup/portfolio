import { AxiarOneDrawing } from "./AxiarOneDrawing";
import { CarbonTraceDrawing } from "./CarbonTraceDrawing";
import { CyberGuardDrawing } from "./CyberGuardDrawing";
import { EcozyonDrawing } from "./EcozyonDrawing";
import { PortfolyoDrawing } from "./PortfolyoDrawing";
import { UniverCityDrawing } from "./UniverCityDrawing";
import { UniversiteDrawing } from "./UniversiteDrawing";

/** Gerçek akıştan çizilen sistem çizimleri (proje adı → çizim). Proje sayfasında (Pafta.tsx), projeler listesinde ve paylaşım görsellerinde (shareSvg.ts) kullanılır. */
export const drawings: Partial<Record<string, () => React.ReactNode>> = {
  "axiar-one": AxiarOneDrawing,
  "cyberguard-ai": CyberGuardDrawing,
  univercity: UniverCityDrawing,
  carbontrace: CarbonTraceDrawing,
  "universite-bilgi-sistemi": UniversiteDrawing,
  "ecozyon-tech": EcozyonDrawing,
  portfolyo: PortfolyoDrawing,
};
