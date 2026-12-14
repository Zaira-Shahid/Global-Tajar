import { Translator } from "@/components/i18n/Translator";
import { gt } from "@/lib/images";
import { absUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/urls";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MainOffset } from "@/components/layout/MainOffset";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookieBar } from "@/components/layout/CookieBar";
import { InquiryListDrawer } from "@/components/inquiry/InquiryListDrawer";
import { Analytics } from "@/components/layout/Analytics";
import { SiteChrome } from "@/components/layout/SiteChrome";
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
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Global Tajar | Leather, Rice & Himalayan Salt Exporter",
    template: "%s | Global Tajar",
  },
  description: site.tagline,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

// Organization + WebSite structured data (sitewide). No street address is published until the client provides it.
const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl() + "/#org",
      name: site.name,
      url: siteUrl(),
      logo: absUrl(gt("logo.png")),
      foundingDate: String(site.founded),
      description: site.tagline,
      email: site.email,
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: site.phone, email: site.email, availableLanguage: ["English", "Arabic", "Urdu"] }],
      ...(Object.values(site.social).filter(Boolean).length ? { sameAs: Object.values(site.social).filter(Boolean) } : {}),
    },
    { "@type": "WebSite", "@id": siteUrl() + "/#website", url: siteUrl(), name: site.name, publisher: { "@id": siteUrl() + "/#org" } },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="pb-16 md:pb-0">
        <Translator />
        <SiteChrome>
          <a
            href="#main"
            className="sr-only z-[60] rounded bg-gold px-4 py-2 font-semibold text-navy-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
        </SiteChrome>
        <Providers>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
          <SiteChrome>
            <Header />
          </SiteChrome>
          <MainOffset>{children}</MainOffset>
          <SiteChrome>
            <Footer />
            <WhatsAppFab />
            <MobileCtaBar />
            <BackToTop />
            <CookieBar />
            <InquiryListDrawer />
          </SiteChrome>
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
