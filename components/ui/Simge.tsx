import { AppWindow, BuildingComplex, Globe, Leaf, type LucideIcon, PanelTop, School, ShieldCheck, Sparkles, Workflow } from "lucide-react";

/** Çerçeveli küçük simge: bilgi satırlarının ve listelerin solunda durur */
export function Simge({ icon: Icon, className = "" }: { icon: LucideIcon; className?: string }) {
  return (
    <span aria-hidden="true" className={`simge grid size-[1.6rem] shrink-0 place-items-center border border-edge bg-bg ${className}`}>
      <Icon className="size-[0.9rem]" />
    </span>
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
