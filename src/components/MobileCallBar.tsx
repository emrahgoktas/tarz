"use client";

import { usePathname } from "next/navigation";
import { site, whatsappHref } from "@/lib/site";

/** Sayfa yoluna göre WhatsApp için hazır mesaj. */
function messageFor(pathname: string) {
  const base = "Merhaba, ";
  const end = " için ücretsiz keşif ve yazılı teklif almak istiyorum.";
  if (pathname.startsWith("/cam-balkon/katlanir")) return `${base}katlanır cam balkon${end}`;
  if (pathname.startsWith("/cam-balkon/surme")) return `${base}sürme cam balkon${end}`;
  if (pathname.startsWith("/cam-balkon/isicamli")) return `${base}ısıcamlı cam balkon${end}`;
  if (pathname.startsWith("/cam-balkon/giyotin")) return `${base}giyotin cam balkon${end}`;
  if (pathname.startsWith("/cam-balkon/balkon-kapatma")) return `${base}balkon kapatma${end}`;
  if (pathname.startsWith("/cam-balkon/fiyatlari")) return `${base}cam balkon fiyatı${end}`;
  if (pathname.startsWith("/bolgeler/pendik")) return `${base}Pendik'te cam balkon${end}`;
  if (pathname.startsWith("/bolgeler/")) return `${base}İstanbul Anadolu Yakası'nda cam balkon${end}`;
  if (pathname.startsWith("/cam-balkon")) return `${base}cam balkon${end}`;
  return `${base}cam balkon ve doğrama${end}`;
}

/**
 * Yalnızca mobilde (lg altı) ekranın altına sabitlenen iki butonlu çağrı çubuğu.
 * Bağlantılarda data-no-track yoktur: tel: ve wa.me tıklamalarını ConversionTracker
 * (belge düzeyinde tek dinleyici) bir kez sayar; burada ayrıca sayım yapılmaz.
 * z-40: mobil menü (z-50) açıkken menünün altında kalır.
 */
export function MobileCallBar() {
  const pathname = usePathname() ?? "/";

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-dark px-3 pt-2 shadow-[0_-4px_16px_rgba(0,0,0,0.25)] lg:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-2">
        <a
          href={site.phoneHref}
          aria-label={`Hemen ara: ${site.phone}`}
          className="flex min-h-[48px] items-center justify-center gap-2 bg-gold px-3 py-3 text-base font-semibold text-dark transition-colors active:bg-gold-dark"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          Hemen Ara
        </a>
        <a
          href={whatsappHref(messageFor(pathname))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile yazın"
          className="flex min-h-[48px] items-center justify-center gap-2 border border-gold bg-dark-soft px-3 py-3 text-base font-semibold text-white transition-colors active:bg-dark"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-gold" aria-hidden>
            <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l6-1.6A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.5.9.9-3.4-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c-.1-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1.1 2.7 11.4 11.4 0 0 0 4.3 3.8c.4.2 1.1.4 1.5.5a3.6 3.6 0 0 0 1.6.1 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.2-.2-.4-.3z" />
          </svg>
          WhatsApp
        </a>
      </div>
    </div>
  );
}
