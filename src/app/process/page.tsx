import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Cpu, Layers, ShieldCheck, Clock } from "lucide-react";
import { processSteps } from "@/data/redesign";
import { SectionIllustration } from "@/components/ui";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generatePageMetadata,
  siteConfig,
} from "@/lib/seo";

export const metadata: Metadata = (() => {
  const exactTitle = "AI Voice & Custom CRM Deployment Process | DigitalX Solutions";
  const description =
    "Launch Missed-Call Recovery & single-location AI Voice Launch in 5–14 days, or deploy multi-location Operate & custom Next.js/PostgreSQL CRM builds in 4–6 weeks.";
  const base = generatePageMetadata("/process", {
    title: "AI Voice & Custom CRM Deployment Process",
    description,
  });
  return {
    ...base,
    title: exactTitle,
    openGraph: {
      ...base.openGraph,
      title: exactTitle,
    },
    twitter: {
      ...base.twitter,
      title: exactTitle,
    },
  };
})();

const detail = [
  {
    week: "Days 1–3 (5–14 Day Track) · Week 1 (4–6 Week Track)",
    title: "Phase 1: Discovery, Intake Audit & Pipeline Mapping",
    body:
      "We sit on real customer call recordings, audit your intake forms, and map every leak between your phone lines, lead capture pages, and scheduling software. For 5–14 day Missed-Call Recovery and single-location AI Voice Launch deployments, we lock scripts and call trees within Days 1–3; multi-location Operate and custom Next.js/PostgreSQL CRM builds complete full schema architecture in Week 1.",
  },
  {
    week: "Days 4–9 (5–14 Day Track) · Weeks 2–4 (4–6 Week Track)",
    title: "Phase 2: CRM Architecture, Webhook Integrations & Prompt Tuning",
    body:
      "We configure your GoHighLevel or HubSpot CRM pipelines, custom fields, and booking calendars—or build your bespoke Next.js/PostgreSQL portal on 4–6 week builds. Next, we engineer system prompts with strict pricing and qualification guardrails, then wire Twilio/Telnyx SIP trunks and n8n webhooks to Jobber, ServiceTitan, Cliniko, or HubSpot with cryptographic signature verification.",
  },
  {
    week: "Days 10–12 (5–14 Day Track) · Week 5 (4–6 Week Track)",
    title: "Phase 3: Synthetic Stress Testing & Supervised Soft Launch",
    body:
      "Before live traffic reaches your system, we run 50+ synthetic test calls covering background jobsite noise, Australian and US regional accents, barge-in interruptions, and booking edge cases. Once verified, single-location AI Voice Launch starts supervised off-peak traffic by Day 10–12 while multi-location and custom CRM builds enter Week 5 user-acceptance testing.",
  },
  {
    week: "Days 13–14 (5–14 Day Track) · Week 6 & Ongoing (4–6 Week Track)",
    title: "Phase 4: Production Cutover & Continuous Optimization",
    body:
      "We cut over conditional call forwarding and missed-call SMS recovery—putting Missed-Call Recovery and single-location AI Voice Launch into production within 5–14 days, and multi-location Operate or custom CRM builds live in 4–6 weeks. Ongoing monthly reviews refine prompts, track call recovery, and expand knowledge bases as you scale.",
  },
];

const processFaqs = [
  {
    question: "How long does a typical AI voice agent deployment take?",
    answer:
      "Missed-Call Recovery and single-location AI Voice Launch deployments go live in 5–14 days, including GoHighLevel or calendar booking, voice prompt tuning, and missed-call text-back. Multi-location Operate rollouts and custom Next.js/PostgreSQL CRM builds with complex database integrations take 4–6 weeks from kickoff to full production.",
  },
  {
    question: "What happens if a caller asks a question the AI doesn't know?",
    answer:
      "The agent never hallucinates or guesses facts. When faced with an unknown policy or complex issue, it acknowledges the limitation honestly, collects the caller's preferred callback time and notes, and immediately triggers an SMS alert to your on-call staff or executes a warm SIP transfer to a mobile phone.",
  },
  {
    question: "Do we have to change our existing phone numbers?",
    answer:
      "No. You keep your existing carrier and phone numbers. We set up conditional call forwarding (e.g. forward on busy or no answer after 3 rings) to your dedicated DigitalX AI SIP trunk, ensuring zero disruption to your published business numbers.",
  },
  {
    question: "What access or assets do you need from our team to begin?",
    answer:
      "During kickoff, we need sample call recordings or common FAQs, your service pricing rules, calendar booking availability, and administrative access to your CRM and domain DNS (if configuring custom email and SMS sending subdomains).",
  },
];

const technicalSafeguards = [
  {
    title: "Fast, Natural Latency Pacing",
    description:
      "We optimize voice streaming using Deepgram Nova-2 speech-to-text, fast inference LLM models, and ElevenLabs conversational audio streaming over WebSockets. We engineer fast, natural conversational responses, eliminating awkward pauses.",
    icon: Clock,
  },
  {
    title: "10DLC Carrier Verification",
    description:
      "For US clients sending SMS text-backs, we submit and manage the complete A2P 10DLC brand and campaign registration through The Campaign Registry, ensuring 99%+ deliverability without carrier spam blocking.",
    icon: ShieldCheck,
  },
  {
    title: "Fail-Safe Human Escalation",
    description:
      "Every workflow includes an immediate escape hatch. If a caller requests a human operator or expresses urgent distress, the call transfers via SIP trunking to your staff line with a pre-recorded whisper summary.",
    icon: Cpu,
  },
  {
    title: "Idempotent Webhook Queues",
    description:
      "To prevent duplicate appointments or multiple SMS messages sent to the same caller, all webhook payloads pass through an idempotent queue in n8n with deduplication caches.",
    icon: Layers,
  },
];

export default function ProcessPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteConfig.domain },
    { name: "Process", url: `${siteConfig.domain}/process` },
  ]);

  const faqSchema = generateFAQSchema(processFaqs);

  return (
    <main className="pb-20 pt-5 md:pt-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="container-shell">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="text-xs font-medium text-brand">
              Dual-Track Delivery Roadmap
            </p>
            <h1 className="mt-3 font-display text-display-md leading-tight text-ink-primary md:text-display-lg">
              5–14 day AI voice launch. 4–6 week custom CRM builds.
            </h1>
            <p className="mt-4 max-w-2xl text-body-lg text-ink-secondary">
              Missed-Call Recovery and single-location AI Voice Launch roll out in 5–14 days, while multi-location Operate deployments and custom Next.js/PostgreSQL CRM builds ship in 4–6 weeks. Every phase delivers working software inside your own infrastructure.
            </p>
          </div>
          <div className="relative">
            <SectionIllustration
              src="/illustrations/process.svg"
              alt="DigitalX 4-phase agile methodology for designing and deploying enterprise automations"
              priority
            />
          </div>
        </div>
      </section>

      {/* 4 Steps Overview */}
      <section className="container-shell mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <article
            key={step.title}
            className="rounded-lg border border-line-subtle bg-surface-raised p-6"
          >
            <p className="font-mono text-overline text-accent">Step {i + 1}</p>
            <h2 className="mt-2 font-display text-2xl text-ink-primary">{step.title}</h2>
            <p className="mt-3 text-body-sm text-ink-secondary">{step.description}</p>
          </article>
        ))}
      </section>

      {/* Detailed Phase Breakdown */}
      <section className="container-shell mt-16 space-y-6">
        <div>
          <h2 className="font-display text-display-sm text-ink-primary">What Each Phase Delivers in Practice</h2>
          <p className="mt-2 text-body-sm text-ink-secondary">
            Here is the exact week-by-week engineering roadmap followed for every AI agent and CRM implementation.
          </p>
        </div>
        <div className="grid gap-5">
          {detail.map((d) => (
            <div
              key={d.title}
              className="rounded-lg border border-line-subtle bg-surface-sunken p-6 md:p-8"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
                  {d.week}
                </span>
              </div>
              <h3 className="mt-3 font-display text-title-lg text-ink-primary">{d.title}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink-secondary">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Standards & Safeguards */}
      <section className="container-shell mt-16">
        <div className="rounded-xl border border-line-subtle bg-surface-raised p-6 md:p-10">
          <div>
            <span className="font-mono text-xs font-medium text-accent">Quality Assurance</span>
            <h2 className="mt-2 font-display text-display-sm text-ink-primary">
              Engineering Delivery Standards &amp; Rollout Safeguards
            </h2>
            <p className="mt-2 text-body-sm text-ink-secondary">
              Deploying voice automation into production demands rigorous telephony controls to protect your brand reputation.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {technicalSafeguards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-lg border border-line-subtle bg-surface-sunken p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deployment Checklist */}
      <section className="container-shell mt-16">
        <div className="rounded-xl border border-line-subtle bg-surface-sunken p-6 md:p-10">
          <h2 className="font-display text-display-sm text-ink-primary">
            Implementation Handover &amp; Deliverables Checklist
          </h2>
          <p className="mt-2 text-body-sm text-ink-secondary">
            At project signoff, your company receives 100% intellectual property ownership of all assets:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm text-ink-secondary">
            <div className="flex items-start gap-3 rounded-lg border border-line-subtle bg-surface-raised p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold text-ink-primary">Full CRM Snapshot</p>
                <p className="mt-1 text-xs text-ink-tertiary">All pipelines, custom fields, SMS templates, and automated workflows.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-line-subtle bg-surface-raised p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold text-ink-primary">Tuned System Prompts</p>
                <p className="mt-1 text-xs text-ink-tertiary">Documented markdown system prompts and service guardrails.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-line-subtle bg-surface-raised p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold text-ink-primary">Carrier &amp; SIP Porting</p>
                <p className="mt-1 text-xs text-ink-tertiary">Direct ownership of all phone numbers, Twilio subaccounts, or Telnyx trunks.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-line-subtle bg-surface-raised p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold text-ink-primary">Team Video SOPs</p>
                <p className="mt-1 text-xs text-ink-tertiary">Short Loom video tutorials for your front-desk and dispatchers.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-line-subtle bg-surface-raised p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold text-ink-primary">Live ROI Dashboard</p>
                <p className="mt-1 text-xs text-ink-tertiary">Real-time tracking of answered calls, booked leads, and recovered revenue.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-line-subtle bg-surface-raised p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold text-ink-primary">30-Day Hypercare</p>
                <p className="mt-1 text-xs text-ink-tertiary">Priority engineering support with same-day prompt iterations post-launch.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="container-shell mt-16">
        <div className="rounded-xl border border-line-subtle bg-surface-raised p-6 md:p-10">
          <h2 className="font-display text-display-sm text-ink-primary">Frequently Asked Questions About Deployment</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {processFaqs.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-line-subtle bg-surface-sunken p-5">
                <h3 className="font-display text-base font-semibold text-ink-primary">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-shell mt-16">
        <div className="rounded-2xl saas-grid-bg border border-border/80 border-t-[3px] border-t-brand bg-white p-8 text-center shadow-sm md:p-12">
          <h2 className="font-display text-display-sm text-foreground">Ready to map your intake funnel?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-body text-ink-secondary">
            A 20-minute fit call covers your current intake, the leaks we usually find in your industry, and whether voice automation is worth
            your time at your current volume.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-deep"
            >
              Book a discovery call
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-lg border border-border/80 bg-surface-sunken px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-200 hover:border-brand/40"
            >
              Review pricing models
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
