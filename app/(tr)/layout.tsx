import { RootShell } from "@/components/layout/RootShell";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata("tr");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="tr">{children}</RootShell>;
}
