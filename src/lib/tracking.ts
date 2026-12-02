/**
 * Google Ads dönüşüm takibi.
 * ID ve etiketler Google Ads hesabı 318-372-3817 içindeki dönüşüm eylemlerine aittir.
 * Kapatmak için Vercel'de NEXT_PUBLIC_GOOGLE_ADS_ID değerini boş bırakın.
 */
export const ads = {
  id: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18601700033",
  labels: {
    /** Web Sitesi - Telefon Tıklama */
    phone: "bENJCP6A3MMdEMHV_aVF",
    /** Web Sitesi - WhatsApp Tıklama */
    whatsapp: "v2tpCIGB3MMdEMHV_aVF",
    /** Web Sitesi - Teklif Formu (WhatsApp) */
    form: "mjlWCISB3MMdEMHV_aVF",
  },
} as const;

export type ConversionKind = keyof typeof ads.labels;

type Gtag = (command: string, name: string, params?: Record<string, unknown>) => void;

export function trackConversion(kind: ConversionKind) {
  if (typeof window === "undefined" || !ads.id) return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", "conversion", { send_to: `${ads.id}/${ads.labels[kind]}` });
}
