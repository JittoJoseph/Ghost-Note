"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

// Anonymous submission pages (/l/*) are never tracked.
export function Analytics() {
  const pathname = usePathname();
  if (!site.gaId || pathname?.startsWith("/l/")) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
      </Script>
    </>
  );
}
