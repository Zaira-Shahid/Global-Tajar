"use client";
import { usePathname } from "next/navigation";

/** Hides the website header, footer and floating buttons inside the CMS studio. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname()?.startsWith("/studio") ? null : <>{children}</>;
}
