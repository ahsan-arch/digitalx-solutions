export const AUD_RATE_MULTIPLIER = 1.54;
export const RETAINER_SETUP_RANGE_USD = "$1,500–$4,500";

export function formatCurrencyPrice(
  usdNumber: number,
  currency: "USD" | "AUD",
  suffix = ""
): string {
  if (currency === "USD") {
    return `$${usdNumber.toLocaleString("en-US")}${suffix}`;
  }
  const audApprox = Math.round((usdNumber * AUD_RATE_MULTIPLIER) / 10) * 10;
  return `A$${audApprox.toLocaleString("en-US")}${suffix}`;
}

export function formatUsdToAud(usdNumber: number): string {
  const audApprox = Math.round((usdNumber * AUD_RATE_MULTIPLIER) / 10) * 10;
  return `A$${audApprox.toLocaleString("en-US")}`;
}

export interface RetainerTierSpec {
  id: "missed-call-recovery" | "launch" | "operate" | "scale";
  name: string;
  price: string;
  usdMonthly: number | null;
  setupFee: string;
  includedMinutes: string;
  summary: string;
  includes: string[];
  cta: string;
  highlight: boolean;
}

export const RETAINER_TIERS: RetainerTierSpec[] = [
  {
    id: "missed-call-recovery",
    name: "Missed-Call Recovery",
    price: "$450/mo",
    usdMonthly: 450,
    setupFee: "$1,500 one-time",
    includedMinutes: "Automated two-way SMS triage",
    summary: "For local operators looking to recover missed calls via instant SMS text-back.",
    includes: [
      "Instant missed-call text-back (under 60 seconds)",
      "10DLC A2P / ACMA brand registration assistance",
      "Two-way SMS conversational triage",
      "Lead notification routing to staff",
      "Monthly recovery performance report",
    ],
    cta: "Start with Recovery",
    highlight: false,
  },
  {
    id: "launch",
    name: "Launch",
    price: "$1,200/mo",
    usdMonthly: 1200,
    setupFee: "$1,500–$2,500 one-time",
    includedMinutes: "Up to 300 AI voice minutes / mo",
    summary: "For solo operators ready to deploy a 24/7 AI voice receptionist.",
    includes: [
      "24/7 AI voice receptionist (up to 300 minutes/mo)",
      "Missed-call text-back & recovery (under 60s)",
      "GoHighLevel or calendar booking integration",
      "Tuned US or Australian accent prompt",
      "Monthly performance review & call logs",
    ],
    cta: "Start with Launch",
    highlight: false,
  },
  {
    id: "operate",
    name: "Operate",
    price: "$2,800/mo",
    usdMonthly: 2800,
    setupFee: "$2,500–$4,500 one-time",
    includedMinutes: "Up to 1,000 AI voice minutes / mo",
    summary: "For multi-location teams scaling lead capture, CRM workflows, and follow-up.",
    includes: [
      "Everything in Launch (up to 1,000 minutes/mo)",
      "Web + WhatsApp + SMS chatbot orchestration",
      "Multi-step nurture & emergency escalation routing",
      "Bi-directional CRM pipeline + lead scoring",
      "Live ROI telemetry dashboard",
      "Bi-weekly optimization calls",
    ],
    cta: "Talk to us",
    highlight: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "Custom",
    usdMonthly: null,
    setupFee: "$3,500–$4,500+ custom scope",
    includedMinutes: "Custom high-concurrency routing",
    summary: "For growth teams running paid ads and multi-channel automation.",
    includes: [
      "Everything in Operate",
      "Meta + Google Ads ops",
      "Server-side tracking + CAPI",
      "Custom n8n workflows & ERP webhooks",
      "Dedicated solutions engineer",
      "Quarterly business review",
    ],
    cta: "Request a quote",
    highlight: false,
  },
];

export interface CrmBuildTierSpec {
  name: string;
  usdPrice: number;
  priceSuffix: string;
  cadence: string;
  timeline: string;
  summary: string;
  highlight: boolean;
  badge: string;
  ownershipBadge?: string;
  features: string[];
  cta: string;
  href: string;
}

export const CRM_BUILD_TIERS: CrmBuildTierSpec[] = [
  {
    name: "CRM Setup & Integration",
    usdPrice: 2200,
    priceSuffix: "",
    cadence: "One-Time Build",
    timeline: "2–3 Weeks Delivery",
    summary: "For growing operators needing turnkey GoHighLevel or HubSpot setup paired with custom n8n webhook pipelines.",
    highlight: false,
    badge: "100% Client-Owned Account",
    features: [
      "Pipeline & custom field architecture setup",
      "Bi-directional calendar & dispatch software sync",
      "Automated lead stage & task triggers",
      "Comprehensive staff SOP & admin handover",
      "100% client-owned account from day one",
    ],
    cta: "Scope Your Integration",
    href: "/contact",
  },
  {
    name: "Hybrid Custom CRM Build",
    usdPrice: 8500,
    priceSuffix: "",
    cadence: "One-Time Build",
    timeline: "3–6 Weeks Delivery",
    summary: "Our flagship hybrid model: bespoke Next.js and PostgreSQL portals built on top of enterprise GHL/HubSpot APIs.",
    highlight: true,
    badge: "Recommended",
    ownershipBadge: "100% Source Code & IP Ownership",
    features: [
      "Everything in Setup & Integration",
      "Bespoke client self-service & staff web portals",
      "Role-Based Access Control (RBAC) security",
      "Legacy data migration & E.164 deduplication",
      "Live telephony & call recording sync",
      "Zero recurring per-seat software licensing fees",
    ],
    cta: "Book an Architecture Call",
    href: "/contact",
  },
  {
    name: "Proprietary / White-Label CRM",
    usdPrice: 15000,
    priceSuffix: "+",
    cadence: "Custom Scope",
    timeline: "6–10 Weeks Delivery",
    summary: "Multi-tenant SaaS architecture with custom billing, multi-agency sub-accounts, and dedicated cloud hosting.",
    highlight: false,
    badge: "Enterprise & Multi-Tenant",
    ownershipBadge: "100% Source Code & IP Ownership",
    features: [
      "Everything in Hybrid Custom CRM",
      "Multi-tenant workspaces & agency sub-accounts",
      "Full white-label custom domain & client branding",
      "Stripe billing & automated subscription engine",
      "Executive revenue & pipeline analytics dashboard",
      "Dedicated CI/CD pipelines & post-launch SLA",
    ],
    cta: "Request Custom Proposal",
    href: "/contact",
  },
];

export const UNIFIED_PRICING_FAQ_ANSWER =
  "Managed plans start at $450/mo for Missed-Call Recovery, $1,200/mo for Launch (full 24/7 AI voice receptionist, up to 300 minutes), and $2,800/mo for Operate (multi-location and advanced CRM workflows, up to 1,000 minutes), with custom pricing for Scale. One-time implementation and CRM integration ranges from $1,500 to $4,500 depending on complexity. Telephony and AI carrier usage are passed through transparently at cost, and AUD invoicing is available.";

/**
 * Solution-page tier presentation derived directly from RETAINER_TIERS so
 * /solutions/ai-voice-agents matches /pricing identically.
 */
export const VOICE_SOLUTION_TIERS = RETAINER_TIERS.slice(0, 3).map((tier) => ({
  name: tier.name,
  price: tier.price.replace("/mo", ""),
  cadence: `per month (+ ${tier.setupFee} setup)`,
  description: tier.summary,
  highlight: tier.highlight,
  features: tier.includes,
}));
