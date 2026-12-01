import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, MessageSquare, Phone, ShieldCheck, Code, Globe, PhoneCall } from "lucide-react";
import { AudioCallPreview } from "@/components/ui/audio-call-preview";
import { getSolutionBySlug, results, solutionLegacyAliases, solutions } from "@/data/redesign";
import { activeIndustries } from "@/data/industries";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateHowToSchema,
  generatePageMetadata,
  generateServicePageSchema,
  siteConfig,
} from "@/lib/seo";

type PageParams = { slug: string };

export function generateStaticParams() {
  const primarySlugs = solutions.map((solution) => ({ slug: solution.slug }));
  const legacySlugs = [
    { slug: "ai-voice-agents" },
    { slug: "ai-voice-receptionists" },
    { slug: "ai-agents-chatbots" },
    { slug: "chatbots" },
    { slug: "lead-generation" },
    { slug: "automated-lead-nurturing" },
    { slug: "hubspot-automation" },
    { slug: "crm-integration" },
  ];
  const allSlugs = Array.from(new Set([...primarySlugs.map((s) => s.slug), ...legacySlugs.map((s) => s.slug)]));
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return { title: "Solution Not Found" };
  }

  const formattedTitle =
    solution.metaTitle ||
    (solution.name.toLowerCase().endsWith("implementation") ||
      solution.name.toLowerCase().endsWith("automation") ||
      solution.name.toLowerCase().endsWith("dashboards")
      ? solution.name
      : `${solution.name} Solutions`);

  if (solution.slug === "ai-voice-agents") {
    const exactTitle = "AI Receptionist Australia | 24/7 AI Voice Agent | DigitalX";
    const exactDescription =
      "Done-for-you AI receptionist for Australian and US businesses. Answers 24/7, books into your calendar and CRM. Managed plans from $450/mo. Hear a live demo.";
    const base = generatePageMetadata("/solutions/ai-voice-agents", {
      title: exactTitle,
      description: exactDescription,
    });
    return {
      ...base,
      title: exactTitle,
      description: exactDescription,
      openGraph: {
        ...base.openGraph,
        title: exactTitle,
        description: exactDescription,
      },
      twitter: {
        ...base.twitter,
        title: exactTitle,
        description: exactDescription,
      },
    };
  }

  return generatePageMetadata(`/solutions/${solution.slug}`, {
    title: formattedTitle,
    description: solution.summary,
  });
}

export default async function SolutionDetailPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const aliasSlug = solutionLegacyAliases[solution.slug];
  const matchingSlugs = aliasSlug ? [solution.slug, aliasSlug] : [solution.slug];

  const relatedIndustries = activeIndustries.filter((industry) =>
    industry.relatedSolutionSlugs.some((s) => matchingSlugs.includes(s as any))
  );
  const LEGACY_CASE_STUDY_SLUGS = new Set(["automation-home-services", "automation-healthcare-clinic"]);

  const relatedCaseStudies = results.filter(
    (r) =>
      !LEGACY_CASE_STUDY_SLUGS.has(r.slug) &&
      r.solutionsUsed.some((s) => matchingSlugs.includes(s as any))
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteConfig.domain },
    { name: "Solutions", url: `${siteConfig.domain}/solutions` },
    { name: solution.name, url: `${siteConfig.domain}/solutions/${solution.slug}` },
  ]);

  const serviceOffers = solution.pricingTiers?.map((tier) => ({
    name: tier.name,
    price: tier.price.replace(/[^0-9.]/g, ""),
    currency: "USD",
  }));

  const serviceSchema = generateServicePageSchema({
    name: solution.name,
    description: solution.summary,
    url: `${siteConfig.domain}/solutions/${solution.slug}`,
    offers: serviceOffers,
  });

  const allFaqs = [
    ...(solution.definition ? [{ question: solution.definition.question, answer: solution.definition.answer }] : []),
    ...(solution.faqs || []),
  ];

  const faqSchema = allFaqs.length > 0 ? generateFAQSchema(allFaqs) : null;

  const howToSchema =
    solution.workflowSteps && solution.workflowSteps.length > 0
      ? generateHowToSchema({
        name: `${solution.name} Deployment & Operating Workflow`,
        description: `Step-by-step engineering and deployment methodology for ${solution.name} at DigitalX Solutions.`,
        steps: solution.workflowSteps.map((step) => ({
          name: step.name,
          text: `${step.text} ${step.detail}`,
        })),
      })
      : null;

  return (
    <main className="pb-20 pt-5 md:pt-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {howToSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      )}

      {/* Hero Header */}
      <section className="container-shell">
        <div
          className={
            solution.slug === "ai-voice-agents"
              ? "grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
              : undefined
          }
        >
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/75 mb-2">
              <span className="font-mono text-xs font-medium text-brand-deep">Engineering Architecture</span>
              <span>•</span>
              <span className="font-medium text-foreground/80">Last reviewed: December 2026</span>
              <span>•</span>
              <Link href="/about/team/jazib-shahid" className="hover:text-brand-deep transition-colors font-medium text-foreground/80">
                Authored by Jazib Shahid (Founder &amp; Lead Solutions Architect)
              </Link>
              <span>•</span>
              <span className="font-medium text-foreground/80">Reviewed by Ahsan Masood (Senior CRM &amp; Telephony Engineer)</span>
            </div>
            <h1 className="mt-2 max-w-4xl font-display text-4xl leading-tight text-foreground md:text-5xl lg:text-6xl">
              {solution.slug === "ai-voice-agents"
                ? "AI Receptionist for Australian and US Service Businesses"
                : solution.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg">
              {solution.summary}
            </p>
            {solution.slug === "ai-voice-agents" && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-deep"
                >
                  Book a Strategy Call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/try-voice-agent"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border/80 bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-100"
                >
                  <PhoneCall className="h-4 w-4 text-brand" />
                  Test Interactive AI Agent Live
                </Link>
              </div>
            )}
          </div>

          {solution.slug === "ai-voice-agents" && (
            <div className="min-h-[420px] sm:min-h-[360px] [contain:layout] rounded-2xl border border-border/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3 mb-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-deep">
                    20s AI Trade Intake Preview
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Real-time Twilio SIP &bull; Tuned AU &amp; US accents &bull; Calendar sync
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-emerald-700 shrink-0">
                  Live Demo
                </span>
              </div>
              <div className="space-y-3">
                <AudioCallPreview
                  src="/demos/plumbing-companies/turn-0.mp3"
                  title="20s AI Trade Intake Preview"
                  scenario="Emergency Call Triage"
                  callerLabel="Burst Pipe Dispatch"
                />
                <AudioCallPreview
                  src="/demos/dental-clinics/turn-0.mp3"
                  title="Dental Clinic New-Patient Demo"
                  scenario="Dental Clinic Reception"
                  callerLabel="After-Hours Chair Scheduling"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* AEO Quick Answer / Direct Definition Box */}
      {solution.definition && (
        <section className="container-shell mt-8">
          <div className="rounded-2xl border border-brand/25 bg-brand/5 p-6 md:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-deep">
              <Code className="h-4 w-4" />
              <span>Technical Definition</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-foreground md:text-2xl">
              {solution.definition.question}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80 md:text-base">
              {solution.definition.answer}
            </p>
          </div>
        </section>
      )}

      {/* Overview & Fit with NAP Card */}
      <section className="container-shell mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <article className="rounded-2xl border border-border/80 bg-surface-50 p-6 md:p-8">
          <h2 className="font-display text-2xl text-foreground">Targeted Outcomes</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/72">
            {solution.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-lg font-semibold text-foreground">Capabilities Included</h3>
          <ul className="mt-3 grid gap-2 text-sm text-foreground/70 sm:grid-cols-2">
            {solution.capabilities.map((capability) => (
              <li key={capability} className="flex items-center gap-2 rounded-xl border border-border/80 bg-white px-3 py-2.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Verified NAP & Strategy Consultation Card */}
        <aside className="flex flex-col justify-between rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-xs font-medium text-brand">Direct Consultation</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-foreground">Schedule a Strategy Call</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Speak directly with an AI automation engineer. We assess your CRM, intake flows, and call volume to model exact ROI.
            </p>

            <div className="mt-6 space-y-3 border-t border-border/80 pt-4 text-xs text-foreground/80">
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                <div>
                  <span className="font-semibold text-foreground">Direct Line: </span>
                  <a href="tel:+61451413786" className="font-medium text-brand hover:underline">
                    +61 451 413 786
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                <div>
                  <span className="font-semibold text-foreground">Operating Hours: </span>
                  <span>Mon–Fri: 8:00am–6:00pm (AEDT & US Eastern coverage)</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                <div>
                  <span className="font-semibold text-foreground">Service Area: </span>
                  <span>Serving Australian and US businesses</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep"
            >
              Book a Strategy Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/61451413786"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-border/80 bg-surface-50 px-5 py-2.5 text-xs font-semibold text-foreground transition hover:bg-surface-100"
            >
              <MessageSquare className="mr-1.5 h-3.5 w-3.5 text-emerald-700" />
              Chat on WhatsApp
            </a>
          </div>
        </aside>
      </section>

      {/* Visual 4-Step Intake Workflow Stepper */}
      {solution.workflowSteps && solution.workflowSteps.length > 0 && (
        <section className="container-shell mt-14">
          <div className="rounded-3xl border border-border/80 bg-white p-6 md:p-10">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium text-foreground/75">How It Works</span>
              <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
                4-Step Intake & Operating Workflow
              </h2>
              <p className="mt-2 text-sm text-foreground/70">
                Engineered for maximum reliability, fast, natural conversational responses, and seamless CRM synchronization.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {solution.workflowSteps.map((step, idx) => (
                <div
                  key={step.name}
                  className="relative flex flex-col justify-between rounded-2xl border border-border/80 bg-surface-50 p-5 transition hover:border-brand/40"
                >
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-xs font-bold text-brand-deep">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold text-foreground">{step.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{step.text}</p>
                  </div>
                  <p className="mt-4 border-t border-border/80 pt-3 text-[11px] leading-relaxed text-foreground/75 italic">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technical Specifications Grid */}
      {solution.technicalSpecs && solution.technicalSpecs.length > 0 && (
        <section className="container-shell mt-14">
          <div className="rounded-3xl border border-border/80 bg-surface-50 p-6 md:p-10">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-brand-deep" />
              <span className="font-mono text-xs font-medium text-ink-secondary">Engineering Architecture</span>
            </div>
            <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">Technical Specifications &amp; Standards</h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {solution.technicalSpecs.map((spec) => (
                <div key={spec.label} className="rounded-2xl border border-border/80 bg-white p-5">
                  <p className="text-xs font-medium text-ink-secondary">{spec.label}</p>
                  <p className="mt-1 font-display text-lg font-bold text-foreground">{spec.value}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{spec.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Comparison Matrix */}
      {solution.comparison && solution.comparison.length > 0 && (
        <section className="container-shell mt-14">
          <div className="rounded-3xl border border-border/80 bg-white p-6 md:p-10">
            <span className="font-mono text-xs font-medium text-foreground/75">Comparative Analysis</span>
            <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
              DigitalX Architecture vs Traditional Solutions
            </h2>
            <p className="mt-2 text-sm text-foreground/70">
              Why owner-operated service brands replace call centers and fragile DIY templates with our engineered stack.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-border/80 bg-surface-50 text-foreground">
                    <th className="py-3 px-4 font-semibold">Capability / Metric</th>
                    <th className="py-3 px-4 font-bold text-brand bg-brand/5">DigitalX Solutions</th>
                    <th className="py-3 px-4 font-semibold text-foreground/70">Traditional Call Center / Agencies</th>
                    <th className="py-3 px-4 font-semibold text-foreground/75">Manual / In-House DIY</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {solution.comparison.map((row) => (
                    <tr key={row.feature} className="hover:bg-surface-50/50">
                      <td className="py-3.5 px-4 font-medium text-foreground">{row.feature}</td>
                      <td className="py-3.5 px-4 font-semibold text-brand bg-brand/5">{row.digitalx}</td>
                      <td className="py-3.5 px-4 text-foreground/70">{row.traditional}</td>
                      <td className="py-3.5 px-4 text-foreground/75">{row.manual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Transparent Investment & ROI Tiers */}
      {solution.pricingTiers && solution.pricingTiers.length > 0 && (
        <section className="container-shell mt-14">
          <div className="rounded-3xl border border-border/80 bg-surface-50 p-6 md:p-10">
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-medium text-ink-secondary">Transparent Investment</span>
              <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
                {solution.slug === "ai-voice-agents"
                  ? "Pricing & Carrier Pass-Through Economics"
                  : "Implementation & Management Tiers"}
              </h2>
              {solution.slug === "ai-voice-agents" ? (
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  DigitalX Solutions structures AI voice receptionist retainers across four predictable flat monthly tiers: Missed-Call Rescue at $450/mo USD (~A$690/mo AUD) including 150 minutes, AI Voice Agent Pro at $1,200/mo USD (~A$1,850/mo AUD) including 600 minutes, Multi-Location Scale at $2,800/mo USD (~A$4,310/mo AUD) including 2,000 minutes, and Custom Enterprise for dedicated high-volume trunks. One-time implementation setup ranges from $1,500 to $4,500 USD depending on CRM schema depth, ServiceTitan or GoHighLevel synchronization, and call-tree complexity. Crucially, all underlying Twilio SIP trunking, carrier minutes, Deepgram Nova-2 transcription, and ElevenLabs voice synthesis pass through transparently at actual usage cost, typically $0.08 to $0.14 per minute, with zero DigitalX markup. Businesses retain 100% ownership of prompt logic, call flows, and customer records, avoiding per-seat SaaS licenses while paying a fraction of a $3,500 to $6,000 monthly front-desk hire. Australian clients can be billed in AUD with GST-compliant tax invoices upon request.
                </p>
              ) : (
                <p className="mt-2 text-sm text-foreground/70">
                  Flat monthly retainers plus <strong className="text-foreground">$1,500–$4,500 one-time setup</strong> depending on CRM &amp; integration scope. All prices are shown in USD, with <strong className="text-foreground">AUD GST-compliant invoicing available</strong> for Australian businesses.
                </p>
              )}
            </div>

            <div className={`mt-8 grid gap-5 ${solution.pricingTiers.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : solution.pricingTiers.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {solution.pricingTiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 md:p-8 bg-white ${tier.highlight ? "border-brand shadow-md ring-1 ring-brand/30" : "border-border/80"
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-foreground">{tier.name}</h3>
                      {tier.highlight && (
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-deep">
                          Recommended
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display text-3xl font-extrabold text-foreground md:text-4xl">{tier.price}</span>
                      <span className="text-xs font-medium text-foreground/75">{tier.cadence}</span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-foreground/70">{tier.description}</p>

                    <ul className="mt-6 space-y-2.5 border-t border-border/80 pt-5 text-xs text-foreground/80">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className={`mt-8 inline-flex items-center justify-center rounded-lg py-2.5 px-5 text-xs font-semibold transition ${tier.highlight
                      ? "bg-brand text-white hover:bg-brand-deep"
                      : "border border-border/80 bg-surface-50 text-foreground hover:bg-surface-100"
                      }`}
                  >
                    Select {tier.name}
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call Data Processing & AU/US Compliance */}
      {solution.slug === "ai-voice-agents" && (
        <section className="container-shell mt-10 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-deep">
                <Globe className="h-4 w-4 text-brand" />
                <span>Call Data Processing &amp; AU/US Compliance</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                AU/US Call Recording &amp; Data Processing Compliance
              </h2>
              <p className="mt-3 text-xs md:text-sm leading-relaxed text-ink-secondary">
                Every DigitalX Solutions voice deployment is engineered with configurable compliance controls tailored to Australian and United States telecommunications law. Inbound SIP streams route through Twilio regional media edges, such as AU1 Sydney or US1 Edge, with TLS-encrypted webhooks delivering transcripts and audio directly into client-owned GoHighLevel, HubSpot, or dedicated PostgreSQL databases. Conversational processing integrates Deepgram Nova-2 or Groq Whisper for speech-to-text alongside Groq LLM inference and ElevenLabs neural synthesis. To align with Australian state and territory Surveillance and Listening Devices Acts and US one-party or all-party consent jurisdictions, agent greeting prompts include mandatory AI disclosure and call-recording notices before capturing sensitive intake data. Outbound follow-up messaging complies with US A2P 10DLC carrier campaign registration and the ACMA Spam Act consent rules in Australia. This architectural documentation constitutes technical guidance rather than formal legal advice; clients verify final disclosure wording with qualified regional counsel.
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-border/70 pt-4 text-xs md:text-sm text-ink-secondary leading-relaxed">
                <li>
                  <strong className="text-foreground">Telephony &amp; SIP Routing (Twilio):</strong> Inbound calls connect over Twilio Elastic SIP / regional carrier forwarding (e.g., Sydney AU / US Edge).
                  {/* TODO: Confirm and pin Twilio AU1 Sydney vs US1 Edge media region per client deployment in Twilio Elastic SIP trunk settings. */}
                </li>
                <li>
                  <strong className="text-foreground">Speech-to-Text (Deepgram Nova-2 &amp; Groq Whisper):</strong> Production voice streams transcribe via Deepgram Nova-2 (interactive browser sandbox uses Groq Whisper at <code className="text-[11px]">api.groq.com</code>).
                  {/* TODO: Verify Deepgram / Groq regional data-residency endpoint and zero-data-retention flag before regulated production onboarding. */}
                </li>
                <li>
                  <strong className="text-foreground">LLM Inference &amp; Text-to-Speech:</strong> Conversational reasoning runs via Groq LLM (<code className="text-[11px]">api.groq.com</code>) paired with ElevenLabs (<code className="text-[11px]">api.elevenlabs.io</code>), Groq TTS, or Edge neural TTS.
                  {/* TODO: Document final production LLM and ElevenLabs regional processing endpoints per tenant agreement. */}
                </li>
                <li>
                  <strong className="text-foreground">Call Recordings &amp; CRM Storage:</strong> Recordings, transcripts, and bookings push directly into client-owned GoHighLevel, HubSpot, or PostgreSQL instances with TLS encryption.
                  {/* TODO: Pin client PostgreSQL / object-storage region (e.g. ap-southeast-2 Sydney for AU vs us-east-1 for US) per SOW. */}
                </li>
                <li>
                  <strong className="text-foreground">AU &amp; US Consent &amp; Carrier Rules:</strong> Greeting prompts support configurable AI disclosure and call-recording notices aligned to Australian state/territory Surveillance &amp; Listening Devices Acts and US one-party/all-party state consent laws, plus US A2P 10DLC SMS registration &amp; ACMA Spam Act compliance. <em className="text-foreground/75">(General information only — not legal advice; confirm required scripts with legal counsel.)</em>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-deep">
                <ShieldCheck className="h-4 w-4 text-brand" />
                <span>Qualification Fit</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                Who It&apos;s For &amp; Who It Isn&apos;t For
              </h3>
              <div className="mt-4 space-y-4 text-xs md:text-sm leading-relaxed">
                <div>
                  <p className="font-semibold text-emerald-800">Strong Fit</p>
                  <p className="mt-1 text-ink-secondary">
                    Trade contractors, medical/dental clinics, legal practices, and multi-location service teams averaging $450+ per job/patient visit who lose leads to voicemail and want done-for-you CRM calendar sync. Explore our{" "}
                    <Link href="/industries/plumbing-companies" className="font-semibold text-brand-deep underline hover:text-foreground">
                      AI receptionist for plumbers and plumbing services
                    </Link>{" "}
                    implementation playbook.
                  </p>
                </div>
                <div className="border-t border-border/70 pt-3">
                  <p className="font-semibold text-foreground">Not the Right Fit</p>
                  <p className="mt-1 text-ink-secondary">
                    Not built for $50/mo DIY voice experimenters or hobbyists with zero CRM integration, or enterprise call centers seeking 500-seat custom hardware PBX replacements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-white p-6 shadow-2xs">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-deep">
              In-Depth Pricing &amp; Setup Guides
            </p>
            <p className="mt-1.5 text-xs md:text-sm text-ink-secondary">
              Compare standalone text-back against full voice receptionists, review Australian pricing bands, or follow our GoHighLevel implementation checklist:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/insights/missed-call-text-back-vs-ai-receptionist"
                className="rounded-xl border border-border/80 bg-surface-50 p-3.5 text-xs font-semibold text-foreground transition hover:border-brand/40 hover:text-brand-deep"
              >
                Missed Call Text Back vs AI Receptionist &rarr;
              </Link>
              <Link
                href="/insights/ai-receptionist-cost-australia"
                className="rounded-xl border border-border/80 bg-surface-50 p-3.5 text-xs font-semibold text-foreground transition hover:border-brand/40 hover:text-brand-deep"
              >
                AI Receptionist Cost in Australia (2026) &rarr;
              </Link>
              <Link
                href="/insights/ai-voice-receptionist-cost"
                className="rounded-xl border border-border/80 bg-surface-50 p-3.5 text-xs font-semibold text-foreground transition hover:border-brand/40 hover:text-brand-deep"
              >
                AI Voice Receptionist Cost &amp; Pass-Through &rarr;
              </Link>
              <Link
                href="/insights/gohighlevel-ai-voice-agent-australia"
                className="rounded-xl border border-border/80 bg-surface-50 p-3.5 text-xs font-semibold text-foreground transition hover:border-brand/40 hover:text-brand-deep"
              >
                GoHighLevel AI Voice Agent Setup (AU) &rarr;
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-surface-50 p-6 text-xs text-foreground/80 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-brand shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">Telephony &amp; AI Compliance Documentation</p>
              <p className="mt-1 leading-relaxed">
                All voice telephony deployments engineered by DigitalX Solutions include configurable AI voice disclosures and carrier 10DLC A2P compliance. Review{" "}
                <Link href="/insights/ai-call-recording-laws-australia-us" className="text-brand underline hover:text-brand-deep">
                  AI Call Recording Laws in Australia &amp; the US
                </Link>{" "}
                and{" "}
                <Link href="/insights/missed-call-text-back-compliance" className="text-brand underline hover:text-brand-deep">
                  Missed-Call Text-Back Compliance
                </Link>.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {solution.faqs && solution.faqs.length > 0 && (
        <section className="container-shell mt-14">
          <div className="rounded-3xl border border-border/80 bg-white p-6 md:p-10">
            <span className="font-mono text-xs font-medium text-foreground/75">Expert Guidance</span>
            <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">Frequently Asked Questions</h2>
            <dl className="mt-6 space-y-6">
              {solution.faqs.map((faq) => (
                <div key={faq.question} className="border-b border-border/80 pb-6 last:border-b-0 last:pb-0">
                  <dt className="font-display text-base font-semibold text-foreground md:text-lg">{faq.question}</dt>
                  <dd className="mt-2 text-xs leading-relaxed text-foreground/72 md:text-sm">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Cross-Link to AI Voice Agents, Pricing & Custom CRM Architecture */}
      {solution.slug === "hubspot-automation" && (
        <section className="container-shell mt-10">
          <div className="rounded-2xl border border-brand/20 bg-brand/5 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-mono text-xs font-semibold text-brand-deep uppercase tracking-wider">Voice-to-CRM Architecture</span>
              <h3 className="font-display text-lg font-bold text-foreground">Pair HubSpot With 24/7 AI Voice Receptionists</h3>
              <p className="text-xs md:text-sm text-ink-secondary max-w-2xl">
                Every inbound call handled by our{" "}
                <Link href="/solutions/ai-voice-agents" className="font-semibold text-brand-deep underline hover:text-foreground">
                  24/7 AI voice agents
                </Link>{" "}
                pushes structured transcripts, audio recordings, and booked slots straight into HubSpot Deals. Review transparent monthly tiers and one-time setup on our{" "}
                <Link href="/pricing" className="font-semibold text-brand-deep underline hover:text-foreground">
                  pricing page
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/solutions/ai-voice-agents"
                className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-deep transition"
              >
                Explore AI Voice Agents
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl border border-border/80 bg-white px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-surface-100 transition"
              >
                View Retainer Pricing
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Cross-Link to Custom CRM Architecture when relevant */}
      {(solution.slug === "crm-integration" || solution.slug === "gohighlevel-implementation") && (
        <section className="container-shell mt-10">
          <div className="rounded-2xl border border-brand/20 bg-brand/5 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-mono text-xs font-semibold text-brand uppercase tracking-wider">Enterprise Scalability</span>
              <h3 className="font-display text-lg font-bold text-foreground">Need a Bespoke Portal or 100% Data Sovereignty?</h3>
              <p className="text-xs md:text-sm text-foreground/75 max-w-2xl">
                If your business has outgrown standard SaaS configurations, explore our{" "}
                <Link href="/development/custom-crm-development" className="font-semibold text-brand underline hover:text-brand-deep">
                  custom CRM architecture
                </Link>{" "}
                and hybrid Next.js/PostgreSQL builds to eliminate recurring per-seat fees entirely.
              </p>
            </div>
            <Link
              href="/development/custom-crm-development"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-deep transition"
            >
              Explore Custom CRM Builds
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      )}

      {/* Related Case Studies */}
      {relatedCaseStudies.length > 0 && (
        <section className="container-shell mt-14">
          <div className="rounded-3xl border border-border/80 bg-white p-6 md:p-10">
            <h2 className="font-display text-2xl text-foreground">Case Studies Using {solution.name}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedCaseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="group rounded-xl border border-border/80 bg-surface-50 p-5 transition-colors hover:border-brand/40"
                >
                  <span className="inline-block rounded-md border border-border/70 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                    {cs.client}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-bold text-foreground">{cs.industry}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">{cs.impact}</p>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-brand-deep transition group-hover:underline">
                    Read case study
                    <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Connected Industry Playbooks */}
      <section className="container-shell mt-14">
        <div className="rounded-3xl border border-border/80 bg-white p-6 md:p-10">
          <h2 className="font-display text-2xl text-foreground">Industry Playbooks That Pair With This Solution</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {relatedIndustries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="rounded-xl border border-border/80 bg-surface-50 p-4 transition hover:border-brand/40"
              >
                <h3 className="text-base font-semibold text-foreground">{industry.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-foreground/68">{industry.headline}</p>
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-brand">
                  View playbook
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
