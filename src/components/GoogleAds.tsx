import Script from "next/script";
import { ConversionTracker } from "@/components/ConversionTracker";
import { ads } from "@/lib/tracking";

export function GoogleAds() {
  if (!ads.id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ads.id}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ads.id}');`}
      </Script>
      <ConversionTracker />
    </>
  );
}
