"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { CONSENT_EVENT, readConsent } from "@/lib/consent";
import { track } from "@/lib/analytics";

/**
 * GA4 loads only after the visitor accepts cookies. Sends a page_view on every client-side navigation and tracks
 * phone, email and WhatsApp clicks (brief §14). quote_submit / inquiry_list_submit / catalogue_download fire on /thank-you.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const pathname = usePathname();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const sync = () => setOk(readConsent() === "accepted");
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  // page_view for the first load (after consent) and for every route change
  useEffect(() => {
    if (id && ok) track("page_view", { page_path: pathname, page_location: window.location.href, page_title: document.title });
  }, [id, ok, pathname]);

  // contact-link click events (event delegation, no per-link wiring)
  useEffect(() => {
    if (!id) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click", { place: location.pathname });
      else if (href.startsWith("mailto:")) track("email_click", { place: location.pathname });
      else if (href.includes("wa.me/")) track("whatsapp_click", { place: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [id]);

  if (!id || !ok) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${id}',{send_page_view:false});`}
      </Script>
    </>
  );
}
