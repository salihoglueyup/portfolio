import { RootShell } from "@/components/layout/RootShell";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata("en");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
