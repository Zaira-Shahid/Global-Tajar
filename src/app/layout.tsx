import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { site } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MainOffset } from "@/components/layout/MainOffset";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookieBar } from "@/components/layout/CookieBar";
import { InquiryListDrawer } from "@/components/inquiry/InquiryListDrawer";
import { Analytics } from "@/components/layout/Analytics";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${site.name} — Leather, Premium Rice & Pink Himalayan Salt Exporter`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="pb-16 md:pb-0">
        <a
          href="#main"
          className="sr-only z-[60] rounded bg-gold px-4 py-2 font-semibold text-navy-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
        <MainOffset>{children}</MainOffset>
        <Footer />
        <WhatsAppFab />
        <MobileCtaBar />
        <BackToTop />
        <CookieBar />
        <InquiryListDrawer />
        <Analytics />
        </Providers>
      </body>
    </html>
  );
}
