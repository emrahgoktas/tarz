"use client";

import { useEffect } from "react";
import { trackConversion } from "@/lib/tracking";

/**
 * Sayfadaki tel: ve WhatsApp bağlantılarına yapılan tıklamaları Google Ads
 * dönüşümü olarak gönderir. Form gönderimi ContactForm içinden ayrıca bildirilir.
 * data-no-track taşıyan bağlantılar sayılmaz.
 */
export function ConversionTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link || link.hasAttribute("data-no-track")) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackConversion("phone");
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(href)) {
        trackConversion("whatsapp");
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
