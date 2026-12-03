"use client";

import { useEffect } from "react";
import { trackClickToCall, trackDemoStart, trackWhatsAppClick } from "@/lib/analytics";

/**
 * Global event-delegation conversion listener ensuring every tel:, WhatsApp/wa.me,
 * and Live AI Demo / audio preview CTA dispatches to GTM dataLayer and gtag across SSR pages.
 */
export function ConversionTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest("a");
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        const pagePath = window.location.pathname || "/";

        if (href.startsWith("tel:")) {
          trackClickToCall(`${pagePath}:${href.replace("tel:", "")}`);
          return;
        }

        if (href.includes("wa.me") || href.includes("whatsapp.com")) {
          trackWhatsAppClick(pagePath);
          return;
        }

        if (href === "/try-voice-agent" || href.startsWith("/try-voice-agent?")) {
          trackDemoStart(`cta:${pagePath}`);
          return;
        }
      }

      const playButton = target.closest('button[aria-label="Play audio call preview"]');
      if (playButton) {
        trackDemoStart(`audio_preview:${window.location.pathname || "/"}`);
      }
    };

    document.addEventListener("click", handleClick, { capture: true, passive: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  return null;
}
