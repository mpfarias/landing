import type { ReactNode } from "react";
import { LocalizedLayout, localizedMetadata, viewport as sharedViewport } from "@/professional/components/LocalizedLayout";

export const viewport = sharedViewport;
export const metadata = localizedMetadata("pt-br");

export default function Layout({ children }: { children: ReactNode }) {
  return <LocalizedLayout locale="pt-br">{children}</LocalizedLayout>;
}
