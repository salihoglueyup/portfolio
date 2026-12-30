import { ViewTransition } from "react";
import { AppWindow, BuildingComplex, Globe, Leaf, type LucideIcon, PanelTop, School, ShieldCheck, Sparkles, Workflow } from "lucide-react";

/**
 * Çerçeveli küçük simge: bilgi satırlarının ve listelerin solunda durur. `gecis`: satırdaki ve sayfanın başındaki simge aynı
 * adı taşır, tıklanınca biri öbürünün yerine büyür (app/globals.css, `.tasin`). Bir ad sayfada bir kez geçer.
 */
export function Simge({ icon: Icon, className = "", gecis }: { icon: LucideIcon; className?: string; gecis?: string }) {
  const simge = (
    <span aria-hidden="true" className={`simge grid size-[1.6rem] shrink-0 place-items-center border border-edge bg-bg ${className}`}>
      <Icon className="size-[0.9rem]" />
    </span>
  );
  if (!gecis) return simge;
  return (
    <ViewTransition name={`simge-${gecis}`} share="tasin" default="none">
      {simge}
    </ViewTransition>
  );
}

const projects: Record<string, LucideIcon> = {
  "axiar-one": BuildingComplex,
  univercity: Sparkles,
  "cyberguard-ai": ShieldCheck,
  carbontrace: Leaf,
  "universite-bilgi-sistemi": School,
  "ecozyon-tech": Globe,
};

/** Listede olmayan proje genel pencere simgesini alır */
export const projectIcon = (slug: string) => projects[slug] ?? PanelTop;

const services: Record<string, LucideIcon> = { ai: Sparkles, automation: Workflow, web: AppWindow, security: ShieldCheck };

export const serviceIcon = (id: string) => services[id] ?? PanelTop;
