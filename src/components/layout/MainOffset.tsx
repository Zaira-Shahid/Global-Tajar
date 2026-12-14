"use client";
import { usePathname } from "next/navigation";

/** Home hero runs under the transparent header; every other page clears the fixed header + top bar. */
export function MainOffset({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const home = path === "/" || !!path?.startsWith("/studio");
  return <main id="main" className={home ? "" : "pt-20 md:pt-[116px]"}>{children}</main>;
}
