"use client";

import { Mail } from "lucide-react";

interface ObfuscatedEmailProps {
  user?: string;
  domain?: string;
  className?: string;
}

/**
 * Renders a direct mailto link consistently during SSR and client hydration
 * so search crawlers and visitors always receive a real clickable email link.
 */
export function ObfuscatedEmail({
  user = "info",
  domain = "digitalx-solutions.com",
  className = "",
}: ObfuscatedEmailProps) {
  const fullEmail = `${user}@${domain}`;

  return (
    <a
      href={`mailto:${fullEmail}`}
      aria-label={`Email us at ${fullEmail}`}
      className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-deep ${className}`}
    >
      <Mail className="h-4 w-4 shrink-0" />
      <span>{fullEmail}</span>
    </a>
  );
}
