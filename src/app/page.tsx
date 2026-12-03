import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, PhoneCall, MessageSquare, Database, Clock, ChevronRight } from "lucide-react";
import { generateBreadcrumbSchema, geoHreflangLanguages, siteConfig } from "@/lib/seo";
import { HeroPreviewTabs, CertifiedPartnerStrip, ProjectCard } from "@/components/ui";
import { processSteps, solutions } from "@/data/redesign";
import factsData from "@/data/facts";

const FeaturedBuildsShowcase = dynamic(
  () => import("@/components/projects/featured-builds-showcase").then((m) => m.FeaturedBuildsShowcase)
);
const FAQAccordion = dynamic(
  () => import("@/components/ui/faq-accordion").then((m) => m.FAQAccordion)
);
const TiltCard = dynamic(
  () => import("@/components/ui/tilt-card").then((m) => m.TiltCard)
);
const StaggerGrid = dynamic(
  () => import("@/components/motion/stagger-group").then((m) => m.StaggerGroup)
);
const StaggerGridItem = dynamic(
  () => import("@/components/motion/stagger-group").then((m) => m.StaggerItem)
);
const SpotlightCard = dynamic(
  () => import("@/components/motion/spotlight-card").then((m) => m.SpotlightCard)
);

export const metadata = {
  title: "AI Receptionists, Text-Back & Custom CRMs | DigitalX Solutions",
  description:
    "Custom CRM development, Next.js web portals, and 24/7 AI voice receptionists serving Australian and US businesses with zero per-seat fees.",
  alternates: {
    canonical: siteConfig.domain,
    languages: geoHreflangLanguages,
  },
  openGraph: {
    title: "AI Receptionists, Text-Back & Custom CRMs | DigitalX Solutions",
    description:
      "Custom CRM development, Next.js web portals, and 24/7 AI voice receptionists serving Australian and US businesses with zero per-seat fees.",
    url: siteConfig.domain,
    siteName: "DigitalX Solutions",
    type: "website",
    images: [
      {
        url: "/api/og?title=AI+Receptionists%2C+Text-Back+%26+Custom+CRMs",
        width: 1200,
        height: 630,
        alt: "AI Receptionists, Text-Back & Custom CRMs | DigitalX Solutions",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Receptionists, Text-Back & Custom CRMs | DigitalX Solutions",
    description:
      "Custom CRM development, Next.js web portals, and 24/7 AI voice receptionists serving Australian and US businesses with zero per-seat fees.",
    images: ["/api/og?title=AI+Receptionists%2C+Text-Back+%26+Custom+CRMs"],
  },
};

const homeFaqs = [
  {
    question: "How fast does the AI answering agent answer incoming calls?",
    answer:
      "Our AI Voice Receptionists deliver fast, natural responses with no robotic pause or delay, answering calls 24/7.",
  },
  {
    question: "Does this AI integrate with existing CRMs?",
    answer:
      "Yes. We specialize in custom GoHighLevel CRM setup and integrate directly with ServiceTitan, HubSpot, and Google Calendar via webhooks and API. Client records, appointment bookings, and full transcripts update automatically.",
  },
  {
    question: "Can the voice agents handle phone number forwarding?",
    answer:
      "Yes, through carriers and Twilio, we connect existing US and Australian numbers, meaning your business can use our services without needing any complex forwarding steps.",
  },
  {
    question: "How does the missed-call lead recovery work?",
    answer:
      "If you are busy on the line, our automated missed-call text back system sends an instant text to the missed caller in under 60 seconds to triage, recover, and schedule the lead.",
  },
];

export default function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteConfig.domain },
  ]);

  const homeGraphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
        "@id": `${siteConfig.domain}/#organization`,
        name: "DigitalX Solutions",
        url: siteConfig.domain,
        logo: `${siteConfig.domain}/icon.svg`,
        image: `${siteConfig.domain}/api/og`,
        telephone: "+61 451 413 786",
        email: "info@digitalx-solutions.com",
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "08:00",
          closes: "18:00",
        },
        areaServed: [
          {
            "@type": "Country",
            name: "Australia",
          },
          {
            "@type": "Country",
            name: "United States",
          },
        ],
        sameAs: [
          "https://www.linkedin.com/company/digitalx-solutions-aus/",
          "https://www.facebook.com/people/Digitalx-solutions/61588252343955/",
          "https://www.instagram.com/digitalx_solutions/",
          "https://github.com/ahsan-arch/digitalx-solutions",
          // Placeholder directory URLs to add once verified live:
          // "https://clutch.co/profile/digitalx-solutions",
          // "https://www.trustpilot.com/review/digitalx-solutions.com",
          // "https://www.industry.gov.au/ai-directory/digitalx-solutions", // Australian Government AI Directory
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraphSchema) }}
      />

      <main id="main" className="pb-24">
        {/* SECTION 1: HERO */}
        <section className="container-shell pt-4 md:pt-6">
          <div className="saas-grid-bg relative overflow-hidden rounded-lg border border-border/80 bg-white/95 px-6 py-8 shadow-xs md:px-10 md:py-12">
            <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
              <div>
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-brand">
                  AI Voice Receptionists, SMS Recovery &amp; Custom CRMs
                </p>
                <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-foreground md:text-5xl font-semibold">
                  24/7 AI Receptionists, Missed-Call Text-Back &amp; Custom CRMs Built for You
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-lg">
                  Stop losing high-intent jobs to voicemail or outgrowing rented SaaS tools. DigitalX Solutions engineers done-for-you 24/7 AI phone answering, under-60-second missed-call text-back, and client-owned custom CRMs with zero per-seat fees across Australia and the United States.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-deep active:scale-[0.98]"
                  >
                    Book a strategy call
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/try-voice-agent"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-sunken"
                  >
                    <PhoneCall className="h-4 w-4 text-brand" />
                    Hear a live AI demo
                  </Link>
                </div>

                {/* Clear Two-Path Routing for Trades/Clinics vs Scaling Operators */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Link
                    href="/solutions/ai-voice-agents"
                    className="group rounded-lg border border-border/80 bg-surface-sunken/70 p-3.5 transition-colors hover:border-brand/40 hover:bg-white"
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-deep">
                      Path A · Trades &amp; Clinics
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-foreground group-hover:text-brand">
                      AI Voice &amp; Missed-Call Recovery &rarr;
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      Managed plans from $450–$2,800/mo with 0% Twilio markup.
                    </p>
                  </Link>

                  <Link
                    href="/development/custom-crm-development"
                    className="group rounded-lg border border-border/80 bg-surface-sunken/70 p-3.5 transition-colors hover:border-brand/40 hover:bg-white"
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-deep">
                      Path B · Scaling Operators
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-foreground group-hover:text-brand">
                      Custom CRM &amp; Workflow Engineering &rarr;
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      Fixed-scope Next.js &amp; PostgreSQL portals from $2,200.
                    </p>
                  </Link>
                </div>
              </div>

              <div className="relative">
                <HeroPreviewTabs />
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-border/80 bg-surface-sunken p-4">
                <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                  $0 Per-Seat
                </p>
                <p className="mt-1 text-sm text-foreground/70">100% Owned source code &amp; IP</p>
              </div>
              <div className="rounded-xl border border-border/80 bg-surface-sunken p-4">
                <p className="font-mono text-2xl font-semibold tabular-nums text-brand">
                  &lt; 60s
                </p>
                <p className="mt-1 text-sm text-foreground/70">Missed-call SMS lead recovery</p>
              </div>
              <div className="rounded-xl border border-border/80 bg-surface-sunken p-4">
                <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                  60%+ Est.
                </p>
                <p className="mt-1 text-sm text-foreground/70">Illustrative 3-yr TCO reduction</p>
              </div>
              <div className="rounded-xl border border-border/80 bg-surface-sunken p-4">
                <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">5–14 Days</p>
                <p className="mt-1 text-sm text-foreground/70">GHL &amp; AI voice launch</p>
              </div>
            </div>

            {/* GEO / AEO System Definition & Architecture Anchor */}
            <div className="mt-8 rounded-xl border border-border/80 bg-surface-sunken p-6 md:p-8">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-brand">
                  System architecture and definition
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  What is an Enterprise AI Voice Receptionist?
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/80">
                  An AI voice receptionist is a real-time conversational telephony agent engineered to answer inbound phone calls 24/7, converse naturally with zero robotic delay, qualify customer requirements, and execute operational workflows, including direct CRM calendar booking, emergency triage dispatch, and automated under-60-second missed-call SMS recovery.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border/80 bg-white p-4">
                  <p className="text-xs font-semibold text-brand">Telephony Layer</p>
                  <p className="mt-1 font-display text-base font-semibold text-foreground">Natural Spoken Intake</p>
                  <p className="mt-1.5 text-xs text-foreground/70 leading-relaxed">
                    Powered by low-latency SIP trunks and Deepgram Nova-2 speech recognition for crystal-clear transcription across Australian and US accents.
                  </p>
                </div>

                <div className="rounded-lg border border-border/80 bg-white p-4">
                  <p className="text-xs font-semibold text-brand">Action Engine</p>
                  <p className="mt-1 font-display text-base font-semibold text-foreground">Live Calendar &amp; CRM Sync</p>
                  <p className="mt-1.5 text-xs text-foreground/70 leading-relaxed">
                    Checks real-time staff availability, books confirmed slots, writes customer notes, and executes warm live transfers for urgent callers.
                  </p>
                </div>

                <div className="rounded-lg border border-border/80 bg-white p-4">
                  <p className="text-xs font-semibold text-brand">Lead Recovery Safeguard</p>
                  <p className="mt-1 font-display text-base font-semibold text-foreground">Under-60s Text-Back</p>
                  <p className="mt-1.5 text-xs text-foreground/70 leading-relaxed">
                    When lines are occupied, automated two-way SMS engages callers in under 60 seconds to lock in quotes before they reach competitors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: PLATFORM INTEGRATIONS STRIP */}
        <section className="container-shell mt-8 md:mt-12">
          <CertifiedPartnerStrip />
        </section>

        {/* SECTION 3: WHY AUTOMATION MATTERS */}
        <section className="cv-auto container-shell mt-16 md:mt-20">
          <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-12 shadow-xs">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-brand">
                The cost of missed inbound calls
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">
                Why Manual Phone Handling &amp; Slow Follow-Ups Cost Real Revenue
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80">
                When a homeowner with a burst pipe or a patient with a toothache calls your business, they need help immediately. Deploying a{" "}
                <Link href="/solutions/ai-voice-agents" className="font-semibold text-brand hover:underline">
                  24/7 AI voice receptionist
                </Link>{" "}
                or an{" "}
                <Link href="/solutions/missed-call-text-back" className="font-semibold text-brand hover:underline">
                  automated missed-call text-back system
                </Link>{" "}
                captures those high-intent inquiries in under 60 seconds. Paired with scalable{" "}
                <Link href="/solutions/gohighlevel-implementation" className="font-semibold text-brand hover:underline">
                  GoHighLevel CRM setups
                </Link>{" "}
                and{" "}
                <Link href="/solutions/n8n-workflow-automation" className="font-semibold text-brand hover:underline">
                  custom n8n automations
                </Link>
                , your leads are triaged, scheduled, and dispatched before they reach a competitor.
              </p>
            </div>

            <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <StaggerGridItem>
                <SpotlightCard className="h-full rounded-xl border border-border/80 bg-surface-sunken p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Zero Call Abandonment</h3>
                  <span className="text-xs font-semibold text-brand">24/7 Voice Answering</span>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    Answers every inbound call immediately, preventing prospective clients from dropping to competitors while you are on jobs.
                  </p>
                </SpotlightCard>
              </StaggerGridItem>

              <StaggerGridItem>
                <SpotlightCard className="h-full rounded-xl border border-border/80 bg-surface-sunken p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                    <Clock className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Instant SMS Dispatch</h3>
                  <span className="text-xs font-semibold text-brand">Under 60-Second Text-Back</span>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    Dispatches a personalized conversational SMS within 60 seconds of an unanswered call to engage the prospect instantly.
                  </p>
                </SpotlightCard>
              </StaggerGridItem>

              <StaggerGridItem>
                <SpotlightCard className="h-full rounded-xl border border-border/80 bg-surface-sunken p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Immediate Engagement</h3>
                  <span className="text-xs font-medium text-brand">Fast SMS &amp; Voice Follow-Up</span>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    Immediate two-way conversational outreach dramatically outperforms delayed follow-ups, securing high-intent prospects before competitors respond.
                  </p>
                </SpotlightCard>
              </StaggerGridItem>

              <StaggerGridItem>
                <SpotlightCard className="h-full rounded-xl border border-border/80 bg-surface-sunken p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                    <Database className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Direct Calendar Booking</h3>
                  <span className="text-xs font-semibold text-brand">Two-Way CRM Integration</span>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    Qualifies job requirements and writes confirmed appointments straight into your calendar and CRM without phone tag.
                  </p>
                </SpotlightCard>
              </StaggerGridItem>
            </StaggerGrid>
          </div>
        </section>

        {/* SECTION 4: BENTO SERVICES OVERVIEW */}
        <section className="cv-auto container-shell mt-16 md:mt-20">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand">Production capability stacks</p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">
                Engineered Systems That Work in Production
              </h2>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                Our core stack combines Next.js and PostgreSQL custom CRM portals with GoHighLevel pipelines, self-hosted n8n webhooks, and 24/7 AI voice intake. Every system deploys directly inside client-owned infrastructure to eliminate recurring seat bloat and connect inbound calls, SMS follow-ups, and calendar bookings.
              </p>
            </div>
            <Link href="/solutions" className="text-sm font-semibold text-brand hover:text-brand-deep shrink-0">
              View all solutions
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* Flagship Bento Card spanning 2 cols on desktop */}
            <div className="md:col-span-2 h-full">
              <TiltCard
                href="/development/custom-crm-development"
                className="rounded-2xl border border-brand/30 bg-white p-6 md:p-8 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep">
                    Flagship Capability
                  </span>
                  <span className="font-mono text-xs font-semibold text-brand">3–6 Wks &bull; $0 Seat Fees</span>
                </div>
                <h3 className="mt-4 font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                  Custom CRM Development &amp; Architecture
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">
                  Bespoke Next.js &amp; PostgreSQL portals built on top of enterprise APIs with Role-Based Access Control (RBAC), E.164 phone deduplication, and 100% IP ownership. Compare 3-year Total Cost of Ownership against per-seat SaaS on our pricing model.
                </p>
                <span className="mt-6 inline-flex items-center text-sm font-semibold text-brand transition group-hover:text-brand-deep">
                  Explore Custom CRM Blueprint
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </span>
              </TiltCard>
            </div>

            {solutions.slice(0, 4).map((solution) => (
              <div key={solution.slug} className="h-full">
                <TiltCard
                  href={`/solutions/${solution.slug}`}
                  className="rounded-xl border border-border/80 bg-white p-6 shadow-xs"
                >
                  <p className="text-xs font-medium text-brand">{solution.tagline}</p>
                  <h3 className="mt-2 font-display text-2xl text-foreground">{solution.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">{solution.summary}</p>
                  <span className="mt-6 inline-flex items-center text-sm font-semibold text-brand transition group-hover:text-brand-deep">
                    Explore {solution.name}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </TiltCard>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: PROJECTS & SHIPPED SOFTWARE */}
        <section className="cv-auto container-shell mt-16 md:mt-20">
          <FeaturedBuildsShowcase />

          <div className="mt-14 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand">Client deployments &amp; architectural models</p>
              <h2 className="mt-2 font-display text-3xl text-foreground md:text-4xl">
                Recent Automation Deployments
              </h2>
              <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                Each deployment or illustrative architectural model below pairs specific operational bottlenecks with client-owned infrastructure across trades, clinics, and advisory groups. Any modeled ROI or seat-cost figures are labeled transparently with calculation inputs so leadership can inspect assumptions before scoping.
              </p>
            </div>
            <Link href="/case-studies" className="text-sm font-semibold text-brand hover:text-brand-deep shrink-0">
              See all case studies
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {["dental-clinic", "plumbing-contractor", "hybrid-field-service-crm"]
              .map((id) => factsData.clientProjects.find((p) => p.id === id))
              .filter((project): project is NonNullable<typeof project> => Boolean(project))
              .map((project) => (
                <div key={project.id} className="h-full transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1">
                  <ProjectCard project={project} />
                </div>
              ))}
          </div>

          {/* Dual CTA after Proof Section */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-deep transition"
            >
              Book a strategy call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/try-voice-agent"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border/80 bg-surface-sunken px-6 py-3 text-sm font-semibold text-foreground hover:border-brand/30 hover:bg-surface-200 transition"
            >
              <PhoneCall className="h-4 w-4 text-brand" />
              Hear a live AI demo
            </Link>
          </div>
        </section>

        {/* SECTION 6: PROCESS */}
        <section className="cv-auto container-shell mt-16 md:mt-20">
          <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-10 shadow-xs">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand">5–14 day voice launch · 4–6 week custom CRM</p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">How We Take You Live Without Friction</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80 md:text-base">
                Missed-Call Recovery and single-location AI Voice Launch go live in 5–14 days, while multi-location Operate and custom Next.js/PostgreSQL CRM builds ship in 4–6 weeks. We engineer, stress-test, and maintain everything inside your own infrastructure.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-4">
              {processSteps.map((step, index) => (
                <div key={step.title} className="h-full rounded-xl border border-border/80 bg-surface-sunken p-5 transition-colors hover:border-brand/30">
                  <p className="font-mono text-xs font-medium text-brand">Phase {index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: INDUSTRIES & CITY COVERAGE */}
        <section className="cv-auto container-shell mt-16 md:mt-20">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand">Industry architectures</p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">
                Tuned for Your Industry &amp; Operating Model
              </h2>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                Serving Australian and US businesses, each industry playbook adapts call triage scripts, CRM pipeline stages, and direct dispatch webhooks to your vertical software. From ServiceTitan and Jobber in trades to Cliniko in allied health, intake rules match how your team books work.
              </p>
            </div>
            <Link href="/industries" className="text-sm font-semibold text-brand hover:text-brand-deep shrink-0">
              View all industry playbooks
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                href: "/industries/plumbers-hvac-trades",
                title: "Plumbers, HVAC & Trades",
                desc: "Emergency dispatch triage, jobsite missed-call text-back, and ServiceTitan/Jobber synchronization.",
                cta: "View Trade Playbook",
              },
              {
                href: "/industries/medical-dental-clinics",
                title: "Medical & Dental Clinics",
                desc: "24/7 patient booking, emergency intake, appointment confirmations, and Cliniko PMS calendar sync.",
                cta: "View Dental Playbook",
              },
              {
                href: "/industries/automotive-workshops",
                title: "Automotive Workshops & Mechanics",
                desc: "Vehicle intake capture, diagnostic quote follow-ups, and automated service reminder SMS sequences.",
                cta: "View Automotive Playbook",
              },
              {
                href: "/industries/beauty-wellness",
                title: "Beauty, Salons & Med Spas",
                desc: "Capture callers while stylists have hands full, automate deposits, and reduce no-shows to near-zero.",
                cta: "View Salon Playbook",
              },
              {
                href: "/industries/professional-services",
                title: "Legal & Professional Services",
                desc: "Conflict-of-interest checks, automated client intake questionnaires, and qualified discovery bookings.",
                cta: "View Professional Playbook",
              },
              {
                href: "/industries/events-hospitality",
                title: "Events, Venues & Hospitality",
                desc: "Private dining and venue hire intake, dietary constraint capture, and instant quote generation.",
                cta: "View Hospitality Playbook",
              },
            ].map((ind) => (
              <Link
                key={ind.href}
                href={ind.href}
                className="group rounded-xl border border-border/80 bg-white p-6 shadow-xs transition-colors hover:border-brand/30"
              >
                <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-brand transition-colors">
                  {ind.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{ind.desc}</p>
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-brand">
                  {ind.cta} <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 8: FAQ ACCORDION */}
        <section className="cv-auto container-shell mt-16 md:mt-20">
          <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-12 shadow-xs">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand">
                Frequently asked questions
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">
                Frequently Asked Implementation Questions
              </h2>
              <p className="mt-3 text-sm text-foreground/80">
                Straightforward answers to the four questions service business owners ask us most frequently.
              </p>
            </div>

            <div className="mt-8">
              <FAQAccordion items={homeFaqs} defaultOpenIndex={0} />
            </div>
          </div>
        </section>

        {/* SECTION 9: FINAL CTA */}
        <section className="container-shell mt-16 md:mt-20">
          <div className="saas-grid-bg rounded-2xl border border-border/80 border-t-[3px] border-t-brand bg-white px-6 py-10 shadow-sm md:px-12 md:py-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-deep">
                  Start Your Build
                </p>
                <h2 className="mt-2 font-display text-3xl tracking-tight md:text-4xl font-semibold leading-tight text-foreground">
                  Stop Losing Jobs to Missed Calls and Slow Follow-Ups
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary md:text-lg">
                  Let us audit your current call volume and map a bespoke automation pipeline. No pushy sales pitch, just a practical architectural plan with fixed pricing.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-brand-deep transition-colors"
                >
                  Book a strategy call
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/try-voice-agent"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border/80 bg-surface-sunken px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-200 hover:border-brand/40"
                >
                  <PhoneCall className="h-4 w-4 text-brand" />
                  Hear a live AI demo
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
