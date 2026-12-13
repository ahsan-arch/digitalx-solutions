import Link from "next/link";
import { companyProfile, footerColumns } from "@/data/redesign";
import { PlatformIntegrationsStrip } from "@/components/ui";
import { ObfuscatedEmail } from "./obfuscated-email";
import { FooterContactLinks } from "./footer-contact-links";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white pt-12 pb-24 md:pt-14 md:pb-10">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Studio Brand & Direct Channels */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded bg-foreground font-mono text-xs font-bold tracking-tight text-surface-page"
              >
                DX
              </span>
              <span className="sr-only"> </span>
              <span className="text-lg font-semibold tracking-tight text-foreground">
                {companyProfile.name}
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              {companyProfile.tagline}
            </p>

            <div className="space-y-2 border-t border-border/70 pt-4 text-sm">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-tertiary">
                Direct Engineering Contact
              </p>
              <div className="pt-0.5">
                <ObfuscatedEmail />
              </div>
              <FooterContactLinks
                phone={companyProfile.phone}
                phoneE164={companyProfile.phoneE164}
                whatsappUrl={companyProfile.whatsappUrl}
              />
              <p className="text-xs text-ink-tertiary">
                {companyProfile.location}
              </p>
            </div>
          </div>

          {/* Single Semantic Footer Link Tree styled responsively via CSS */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-8"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-tertiary">
                  {column.title}
                </h3>
                <ul className="space-y-1.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[32px] items-center py-0.5 text-[13px] leading-snug text-ink-secondary transition-colors hover:text-brand md:block md:min-h-0"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 md:mt-12">
          <PlatformIntegrationsStrip />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border/80 pt-6 text-xs text-ink-tertiary sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {companyProfile.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Serving Australian &amp; US businesses</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
