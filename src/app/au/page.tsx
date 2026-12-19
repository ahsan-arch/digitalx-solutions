import type { Metadata } from "next";
import Link from "next/link";
import { SectionIllustration, ServiceAreaMap } from "@/components/ui";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo/schemas";
import {
  generateLocalBusinessSchema,
  generatePageMetadata,
  siteConfig,
} from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata("/au", {
  title: "AI Automation Agency Australia | Voice Agents & CRM",
  description:
    "AI automation agency for Australian businesses: 24/7 AI voice agents from $450/mo, <60s missed-call text-back & GoHighLevel setups. AUD GST invoices.",
});

const auLocalBusiness = generateLocalBusinessSchema({
  pathname: "/au",
  name: "DigitalX Solutions Australia",
  description:
    "AI voice agents, missed-call text-back, GoHighLevel CRM automation, and custom CRM development for Australian service businesses.",
  addressCountry: "AU",
  areaServed: [
    { type: "Country", name: "Australia" },
  ],
});

const auFaqs = [
  {
    question: "What does DigitalX Solutions do for service businesses in Australia?",
    answer:
      "We build AI voice receptionists, missed call recovery, automated lead nurture, GoHighLevel and CRM systems, and Meta Ads tracking for Australian service businesses, from trades and clinics to salons and professional services, nationwide.",
  },
  {
    question: "Which Australian cities does DigitalX Solutions serve?",
    answer:
      "We work with businesses across Sydney, Perth, Brisbane, Melbourne, Adelaide, Canberra, and regional Western Australia (including Bunbury and South West WA), with booking flows tuned for AEDT and AWST time zones.",
  },
  {
    question: "How much does an AI voice agent or automation setup cost in Australia?",
    answer:
      "Managed plans start at $450/mo USD for Missed-Call Recovery, $1,200/mo USD for Launch (full 24/7 AI voice receptionist, up to 300 minutes), and $2,800/mo USD for Operate (multi-location and advanced CRM workflows, up to 1,000 minutes), with Scale priced custom. One-time implementation ranges from $1,500 to $4,500 USD, and Australian clients can be invoiced in AUD with GST tax documentation upon request.",
  },
  {
    question: "What makes DigitalX Solutions different from other Australian automation agencies?",
    answer:
      "One team combines web development, AI automation, and performance marketing, so Australian businesses get aligned strategy and delivery from a single partner, with local time zone aware automation and Australian payment integrations such as Stripe AU and Ezidebit.",
  },
  {
    question: "Does DigitalX Solutions follow Australian privacy rules?",
    answer:
      "Yes. We align data handling with the Australian Privacy Principles under the Privacy Act, support consent based tracking, and keep customer data secure.",
  },
];

export default function AuPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: siteConfig.domain },
    { name: "Australia", url: `${siteConfig.domain}/au` },
  ]);
  const auServiceSchema = buildServiceSchema({
    name: "AI Voice Receptionist & Automation Services Australia",
    description:
      "24/7 AI voice receptionists, under-60-second missed-call text-back, GoHighLevel systems, and client-owned custom CRMs for Australian service businesses.",
    url: `${siteConfig.domain}/au`,
    price: "450",
    areaServed: ["Australia"],
  });
  const faqSchema = buildFaqSchema(auFaqs);

  return (
    <main className="pb-20 pt-5 md:pt-7">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={auLocalBusiness} />
      <JsonLd data={auServiceSchema} />
      <JsonLd data={faqSchema} />

      <section className="container-shell">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="text-xs font-medium text-brand">Australia Delivery</p>
            <h1 className="mt-3 font-display text-display-md leading-tight text-ink-primary md:text-display-lg">
              Automation services for Australian service businesses.
            </h1>
            <p className="mt-4 max-w-2xl text-body-lg text-ink-secondary">
              Serving Australian businesses remotely across Sydney, Perth, Brisbane, Melbourne, Adelaide, and regional Western Australia (including Bunbury and South West WA). Deploying{" "}
              <Link href="/solutions/ai-voice-agents" className="font-semibold text-accent hover:underline">
                Australian AI voice agents
              </Link>
              ,{" "}
              <Link href="/solutions/missed-call-text-back" className="font-semibold text-accent hover:underline">
                tradie missed-call text-back
              </Link>
              , and{" "}
              <Link href="/solutions/gohighlevel-implementation" className="font-semibold text-accent hover:underline">
                GoHighLevel CRM systems
              </Link>{" "}
              with transparent{" "}
              <Link href="/pricing" className="font-semibold text-accent hover:underline">
                AUD &amp; USD pricing
              </Link>{" "}
              tuned for Australian Privacy Principles.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/solutions/ai-voice-agents"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover shadow-xs"
              >
                Explore AI Voice Agents AU
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-lg border border-line-subtle bg-surface-raised px-5 py-2.5 text-sm font-semibold text-ink-primary transition hover:border-accent"
              >
                View AUD Pricing &amp; Retainers
              </Link>
            </div>
          </div>
          <div className="relative">
            <SectionIllustration
              src="/illustrations/au.svg"
              alt="DigitalX Solutions Australian operations map for AI voice agents and CRM integrations"
              priority
            />
          </div>
        </div>
      </section>

      {/* Direct Answer Block for Generative AI Search (GEO) */}
      <section className="container-shell mt-10">
        <div className="rounded-xl border border-brand/25 bg-brand/5 p-6 md:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-brand-deep">
            Australian Service Summary &bull; Done-For-You vs. DIY Bots
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink-primary md:text-2xl">
            What DigitalX Solutions Builds for Australian Businesses
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary md:text-base">
            DigitalX Solutions is a remote AI automation and custom CRM engineering team aligned to Australian business hours (AEDT/AEST and AWST). Unlike A$79–A$99 self-serve message-taking apps that leave owners writing prompts and manually re-keying leads, our done-for-you builds integrate 24/7 AI voice receptionists, under-60-second missed-call text-back, and GoHighLevel or n8n workflows directly into ServiceM8, simPRO, ServiceTitan, Cliniko, and Xero. Managed plans start at $450/mo USD for Missed-Call Recovery, $1,200/mo USD for Launch (24/7 AI Voice up to 300 mins/mo), and $2,800/mo USD for Operate (multi-location up to 1,000 mins/mo) plus $1,500–$4,500 one-time setup, with raw Twilio AU pass-through billing and optional AUD GST tax invoices.
          </p>
        </div>
      </section>

      <section className="container-shell mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-lg border border-line-subtle bg-surface-raised p-6 md:p-8">
          <h2 className="font-display text-display-sm text-ink-primary">Why Australian operators pick us</h2>
          <ul className="mt-5 space-y-3 text-body text-ink-secondary">
            <li>• AU-localised AI voice agents tuned for Australian English accents, postcodes, and GST invoicing.</li>
            <li>• AEDT / AEST / AWST scheduling baked into every calendar and dispatch booking flow.</li>
            <li>• Privacy Act 1988 (APP) and ACMA Spam Act 2003 aligned handling for clinics and trade fleets.</li>
            <li>• Remote engineering team aligned to Australian business hours with direct Slack and WhatsApp support.</li>
            <li>• Local payment and accounting integrations (Stripe AU, Ezidebit, Xero).</li>
          </ul>
        </div>
        <ServiceAreaMap />
      </section>

      <section className="container-shell mt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-medium text-ink-tertiary">Australian Capabilities</span>
            <h2 className="mt-2 font-display text-display-sm text-ink-primary">Core AI &amp; Revenue Automations for Australian Businesses</h2>
          </div>
          <Link href="/try-voice-agent" className="text-sm font-semibold text-accent hover:underline">
            Try our live AI voice receptionist demo &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/solutions/ai-voice-agents" className="group rounded-lg border border-line-subtle bg-surface-raised p-6 transition hover:border-accent">
            <h3 className="font-display text-title-lg text-ink-primary group-hover:text-accent">AI Voice Agents Australia</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              24/7 AI receptionists tuned with Australian English accents, AEST/AWST time zones, and live calendar booking.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-accent">Explore AI Voice &rarr;</span>
          </Link>

          <Link href="/solutions/missed-call-text-back" className="group rounded-lg border border-line-subtle bg-surface-raised p-6 transition hover:border-accent">
            <h3 className="font-display text-title-lg text-ink-primary group-hover:text-accent">Tradie Missed-Call Text-Back</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Instant SMS text-back in under 60 seconds compliant with Spam Act 2003, recovering after-hours tradie leads.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-accent">Explore Recovery &rarr;</span>
          </Link>

          <Link href="/solutions/n8n-workflow-automation" className="group rounded-lg border border-line-subtle bg-surface-raised p-6 transition hover:border-accent">
            <h3 className="font-display text-title-lg text-ink-primary group-hover:text-accent">Custom n8n Workflows</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Connect ServiceM8, simPRO, Xero, and CRMs with automated webhook workflows that eliminate manual data entry.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-accent">Explore n8n Workflows &rarr;</span>
          </Link>

          <Link href="/solutions/gohighlevel-implementation" className="group rounded-lg border border-line-subtle bg-surface-raised p-6 transition hover:border-accent">
            <h3 className="font-display text-title-lg text-ink-primary group-hover:text-accent">GoHighLevel Australia Setup</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Australian GoHighLevel agency builds, industry snapshots, localized SMS twilio/carrier routing, and pipeline hygiene.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-accent">Explore GHL Setup &rarr;</span>
          </Link>
        </div>
      </section>

      <section className="container-shell mt-16">
        <h2 className="font-display text-display-sm text-ink-primary">Cities we serve across Australia</h2>
        <p className="mt-3 max-w-2xl text-body text-ink-secondary">
          Serving Australian and US businesses remotely across every Australian capital and regional hub.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-lg border border-line-subtle bg-surface-raised p-6">
            <h3 className="font-display text-title-lg text-ink-primary">Automation for Sydney businesses</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Serving Australian and US businesses including Greater Sydney tradies, dental clinics, and service operators.
              GoHighLevel, AI voice, and Missed call text back deployed across NSW based home services, healthcare,
              and professional services.
            </p>
          </article>
          <article className="rounded-lg border border-line-subtle bg-surface-raised p-6">
            <h3 className="font-display text-title-lg text-ink-primary">Automation agency Melbourne</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Melbourne and Geelong service businesses face long inbound queues during peak demand. We deploy AI
              voice agents tuned for Victorian accents, AEDT calendar logic, and Privacy Act aligned data handling
              for medical and legal practices.
            </p>
          </article>
          <article className="rounded-lg border border-line-subtle bg-surface-raised p-6">
            <h3 className="font-display text-title-lg text-ink-primary">Automation agency Brisbane</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Brisbane and South East Queensland HVAC, roofing, and pool service operators depend on speed to lead.
              Our missed-call text-back targets recovering 30%–50% of unanswered after-hours callers across SEQ time zones (illustrative estimate; outcomes vary by call volume and follow-up speed).
            </p>
          </article>
          <article className="rounded-lg border border-line-subtle bg-surface-raised p-6">
            <h3 className="font-display text-title-lg text-ink-primary">Automation agency Perth</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              AWST puts Perth two hours behind the eastern states, which means local businesses miss calls from
              east coast leads after 5pm WA time. Our 24/7 AI voice agents close that gap end to end.
            </p>
          </article>
          <article className="rounded-lg border border-line-subtle bg-surface-raised p-6">
            <h3 className="font-display text-title-lg text-ink-primary">Automation agency Adelaide</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Adelaide trade and healthcare operators lean heavily on referrals and repeat business. We layer
              automated review, referral, and reactivation flows on top of your existing booking system so the
              network compounds without manual chase.
            </p>
          </article>
          <article className="rounded-lg border border-line-subtle bg-surface-raised p-6">
            <h3 className="font-display text-title-lg text-ink-primary">Regional NSW, VIC, QLD &amp; WA (Including Bunbury)</h3>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Tradies and clinics in regional WA (including Bunbury, Busselton, Mandurah, and Geraldton) alongside Newcastle, Wollongong, Toowoomba, Bendigo, and Geelong are especially hurt by missed calls. Our{" "}
              <Link href="/solutions/ai-voice-agents" className="font-semibold text-accent hover:underline">
                24/7 AI voice agents
              </Link>{" "}
              and{" "}
              <Link href="/pricing" className="font-semibold text-accent hover:underline">
                managed AUD retainers
              </Link>{" "}
              turn after-hours inquiries into booked local work across every Australian postcode. Compare options in our{" "}
              <Link href="/insights/ai-receptionist-cost-australia" className="font-semibold text-accent hover:underline">
                AI Receptionist Cost Australia guide
              </Link>{" "}
              or{" "}
              <Link href="/insights/gohighlevel-ai-voice-agent-australia" className="font-semibold text-accent hover:underline">
                GoHighLevel AI Voice Agent Australia setup guide
              </Link>.
            </p>
          </article>
        </div>
      </section>

      <section className="container-shell mt-16">
        <h2 className="font-display text-display-sm text-ink-primary">Australia frequently asked questions</h2>
        <div className="mt-6 space-y-3">
          {auFaqs.map((faq) => (
            <details key={faq.question} className="rounded-lg border border-line-subtle bg-surface-raised p-5">
              <summary className="cursor-pointer list-none text-base font-semibold text-ink-primary">
                {faq.question}
              </summary>
              <p className="mt-3 text-body-sm leading-relaxed text-ink-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-shell mt-16">
        <div className="flex flex-col justify-between rounded-2xl border border-line-subtle bg-surface-raised p-6 md:p-8 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 mr-2" />
            <span className="font-mono text-xs font-medium text-accent">Serving Australian and US Businesses</span>
            <h2 className="mt-2 font-display text-title-lg text-ink-primary">
              Ready to automate your Australian service business?
            </h2>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Serving Australian and US businesses | Mon–Fri 8am–6pm AEDT
            </p>
            <div className="mt-3 flex items-center gap-4 text-body-sm">
              <a href="tel:+61451413786" className="font-semibold text-accent hover:underline">
                Call +61 451 413 786
              </a>
              <a href="https://wa.me/61451413786" target="_blank" rel="noopener noreferrer" className="text-ink-secondary hover:text-accent">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-0">
            <Link
              href="/solutions/ai-voice-agents"
              className="inline-flex items-center rounded-xl border border-line-subtle bg-surface-page px-5 py-3 text-sm font-semibold text-ink-primary hover:border-accent transition"
            >
              AI Voice Agents AU
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-xl border border-line-subtle bg-surface-page px-5 py-3 text-sm font-semibold text-ink-primary hover:border-accent transition"
            >
              View Pricing
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover shadow-sm transition"
            >
              Book an AU Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
