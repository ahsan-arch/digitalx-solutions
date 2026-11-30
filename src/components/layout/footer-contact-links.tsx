"use client";

import { Phone, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { trackClickToCall, trackWhatsAppClick } from "@/lib/analytics";

interface FooterContactLinksProps {
  phone: string;
  phoneE164: string;
  whatsappUrl: string;
}

export function FooterContactLinks({ phone, phoneE164, whatsappUrl }: FooterContactLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5">
      <a
        href={`tel:${phoneE164}`}
        onClick={() => trackClickToCall(`footer:${phone}`)}
        aria-label={`Call DigitalX Solutions at ${phone}`}
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
      >
        <Phone className="h-4 w-4 text-brand shrink-0" />
        <span>{phone}</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("footer_direct")}
        aria-label="WhatsApp Direct — Message us on WhatsApp"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
      >
        <WhatsAppIcon className="h-4 w-4 text-emerald-700 shrink-0" />
        <span>WhatsApp Direct</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-ink-tertiary" />
      </a>
    </div>
  );
}
