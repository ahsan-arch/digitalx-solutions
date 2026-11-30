"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { Check, ArrowRight, ShieldCheck, Database, Layers, ChevronDown } from "lucide-react";
import { MotionProvider, SpotlightCard, StaggerGroup, StaggerItem, AnimatedCounter } from "@/components/motion";
import factsData from "@/data/facts";
import { AUD_RATE_MULTIPLIER, CRM_BUILD_TIERS, formatCurrencyPrice, RETAINER_SETUP_RANGE_USD } from "@/data/pricing";
import { cn } from "@/lib/utils";

interface RetainerTier {
  name: string;
  price: string;
  setupFee?: string;
  includedMinutes?: string;
  summary: string;
  includes: string[];
  cta: string;
  highlight: boolean;
}

interface PricingTabsProps {
  retainerTiers: RetainerTier[];
  carrierTable: React.ReactNode;
  calculatorNode: React.ReactNode;
}

const AUD_MULTIPLIER = factsData.servicePricingRanges.audRateMultiplier || AUD_RATE_MULTIPLIER;

const crmTiers = CRM_BUILD_TIERS;

const aeoBlocks = [
  {
    question: "What is a hybrid custom CRM?",
    answer:
      "A hybrid custom CRM pairs a bespoke, high-performance web interface (built with Next.js and PostgreSQL) with battle-tested enterprise backend APIs like GoHighLevel or HubSpot. This architecture delivers custom data schemas, role-based access control, and 100% IP ownership while eliminating per-seat SaaS licensing taxes and avoiding the high risk of building a CRM entirely from scratch.",
  },
  {
    question: "How much does custom CRM development cost?",
    answer:
      "Custom CRM development at DigitalX Solutions starts at $2,200 USD (~A$3,390 AUD) for turnkey API setup and webhook integration, $8,500 USD (~A$13,090 AUD) for a production hybrid custom CRM with bespoke client portals, and $15,000+ USD (~A$23,100+ AUD) for proprietary multi-tenant platforms with zero recurring seat fees.",
  },
  {
    question: "How long does it take to build a custom CRM?",
    answer:
      "A production-grade hybrid custom CRM typically ships in 3 to 6 weeks. Simple API integrations and workflow configurations deploy in 2 to 3 weeks, while complex proprietary or multi-tenant white-label architectures with custom billing and multi-region telephony take 6 to 10 weeks from architectural discovery to production launch.",
  },
];

const PILL_SPRING = { type: "spring" as const, stiffness: 380, damping: 32 };
const EASE_PRECISION: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PricingTabs({ retainerTiers, carrierTable, calculatorNode }: PricingTabsProps) {
  const [activeTab, setActiveTab] = useState<"crm" | "retainers">("retainers");
  const [currency, setCurrency] = useState<"USD" | "AUD">("USD");
  const [openAeoIndices, setOpenAeoIndices] = useState<number[]>([0, 1, 2]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab");
    if (tabParam === "custom-crm" || tabParam === "crm" || window.location.hash === "#tabpanel-crm" || window.location.hash === "#custom-crm") {
      setActiveTab("crm");
    } else if (tabParam === "retainers" || window.location.hash === "#tabpanel-retainers" || window.location.hash === "#pricing-calculator") {
      setActiveTab("retainers");
    }
  }, []);

  const selectTab = (tab: "crm" | "retainers", scrollTargetId?: string) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab === "crm" ? "custom-crm" : "retainers");
      window.history.replaceState(null, "", url.pathname + url.search + (scrollTargetId ? `#${scrollTargetId}` : ""));
      if (scrollTargetId) {
        requestAnimationFrame(() => {
          document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  };

  const toggleAeoIndex = (idx: number) => {
    setOpenAeoIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const tcoRows = [
    {
      category: "Per-Seat Software Fees (20 Users)",
      legacy:
        currency === "USD"
          ? "$2,000 – $3,000 / month ($72,000 – $108,000 over 3 yrs)"
          : "A$3,080 – A$4,620 / month (A$110,880 – A$166,320 over 3 yrs)",
      digitalx: `${currency === "USD" ? "$0" : "A$0"} / month (Unlimited internal & client seats)`,
      winner: true,
    },
    {
      category: "Initial Implementation & Migration",
      legacy:
        currency === "USD"
          ? "$5,000 – $15,000+ (Consultant fees)"
          : "A$7,700 – A$23,100+ (Consultant fees)",
      digitalx:
        currency === "USD"
          ? "$8,500 – $15,000 (Fixed-scope build)"
          : "A$13,090 – A$23,100 (Fixed-scope build)",
      winner: false,
    },
    {
      category: "Monthly Cloud Hosting & APIs",
      legacy: "Included in seat fees",
      digitalx:
        currency === "USD"
          ? "~$100 – $250 / month (Direct pass-through)"
          : "~A$155 – A$385 / month (Direct pass-through)",
      winner: false,
    },
    {
      category: "3-Year Total Cost of Ownership (Illustrative estimate)",
      legacy:
        currency === "USD"
          ? "$77,000 – $123,000+"
          : "A$118,580 – A$189,420+",
      digitalx:
        currency === "USD"
          ? "$12,100 – $24,000 (60%+ illustrative savings)"
          : "A$18,630 – A$36,960 (60%+ illustrative savings)",
      winner: true,
    },
    {
      category: "Asset Ownership & Codebase",
      legacy: "Rented (lose access if you cancel)",
      digitalx: "100% Owned (Your repo, your database)",
      winner: true,
    },
  ];

  const formatRetainerPrice = (rawUsdPrice: string) => {
    const match = rawUsdPrice.match(/\$([\d,]+)/);
    if (!match) return rawUsdPrice;
    const numeric = Number(match[1].replace(/,/g, ""));
    if (currency === "USD") return rawUsdPrice;
    const converted = formatCurrencyPrice(numeric, "AUD");
    return `${converted}/mo`;
  };

  return (
    <MotionProvider>
      <div className="w-full">
        {/* Top Jump Links */}
        <nav
          aria-label="Quick section jump links"
          className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-ink-secondary"
        >
          <a
            href="?tab=retainers#tabpanel-retainers"
            onClick={(e) => {
              e.preventDefault();
              selectTab("retainers", "tabpanel-retainers");
            }}
            className="hover:text-brand-deep transition-colors underline decoration-border underline-offset-4"
          >
            AI Voice Retainers ($450–$2,800/mo)
          </a>
          <a
            href="?tab=retainers#pricing-calculator"
            onClick={(e) => {
              e.preventDefault();
              selectTab("retainers", "pricing-calculator");
            }}
            className="hover:text-brand-deep transition-colors underline decoration-border underline-offset-4"
          >
            Monthly Inbound Calls Calculator
          </a>
          <a
            href="?tab=custom-crm#tabpanel-crm"
            onClick={(e) => {
              e.preventDefault();
              selectTab("crm", "tabpanel-crm");
            }}
            className="hover:text-brand-deep transition-colors underline decoration-border underline-offset-4"
          >
            Custom CRM Builds ($2,200+)
          </a>
        </nav>

        {/* Controls Row: Category Tabs + USD/AUD Currency Switch */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <div
            role="tablist"
            aria-label="Pricing Categories"
            className="relative inline-flex flex-wrap justify-center gap-1 rounded-lg border border-border/80 bg-surface-sunken p-1 shadow-2xs"
          >
            <button
              role="tab"
              id="tab-retainers"
              aria-controls="tabpanel-retainers"
              aria-selected={activeTab === "retainers"}
              onClick={() => selectTab("retainers")}
              type="button"
              className={cn(
                "relative z-10 flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                activeTab === "retainers"
                  ? "text-foreground"
                  : "text-ink-secondary hover:text-foreground"
              )}
            >
              {activeTab === "retainers" && (
                <m.span
                  layoutId="pricing-tab-pill"
                  transition={PILL_SPRING}
                  className="absolute inset-0 rounded-md border border-border/70 bg-white shadow-2xs"
                  aria-hidden="true"
                />
              )}
              <Layers className={cn("relative z-10 h-4 w-4", activeTab === "retainers" ? "text-brand" : "text-ink-secondary")} />
              <span className="relative z-10">AI Voice &amp; Automation Retainers</span>
            </button>

            <button
              role="tab"
              id="tab-crm"
              aria-controls="tabpanel-crm"
              aria-selected={activeTab === "crm"}
              onClick={() => selectTab("crm")}
              type="button"
              className={cn(
                "relative z-10 flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                activeTab === "crm"
                  ? "text-foreground"
                  : "text-ink-secondary hover:text-foreground"
              )}
            >
              {activeTab === "crm" && (
                <m.span
                  layoutId="pricing-tab-pill"
                  transition={PILL_SPRING}
                  className="absolute inset-0 rounded-md border border-border/70 bg-white shadow-2xs"
                  aria-hidden="true"
                />
              )}
              <Database className={cn("relative z-10 h-4 w-4", activeTab === "crm" ? "text-brand" : "text-ink-secondary")} />
              <span className="relative z-10">Custom CRM &amp; Engineering Builds</span>
            </button>
          </div>

          {/* USD / AUD Currency Toggle */}
          <div
            role="group"
            aria-label="Select pricing display currency"
            className="inline-flex items-center rounded-lg border border-border/80 bg-surface-sunken p-1 shadow-2xs"
          >
            {(["USD", "AUD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                aria-pressed={currency === curr}
                className={cn(
                  "rounded-md px-3.5 py-2 font-mono text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                  currency === curr
                    ? "border border-border/70 bg-white text-brand-deep shadow-2xs"
                    : "text-ink-secondary hover:text-foreground"
                )}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {currency === "AUD" && (
          <p className="mt-3 text-center text-xs text-ink-secondary">
            {factsData.servicePricingRanges.audExchangeRateNote}.
          </p>
        )}

        {/* SSR-Mounted Tab Panels (both rendered in HTML so search engines & LLMs index all semantic tables) */}
        <div
          id="tabpanel-crm"
          role="tabpanel"
          aria-labelledby="tab-crm"
          aria-hidden={activeTab !== "crm"}
          className={cn("mt-10", activeTab !== "crm" && "hidden")}
        >
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-deep">
              Fixed-Scope Milestone Deliveries
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              Fixed-Scope Custom CRM &amp; Engineering Builds
            </h2>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-ink-secondary">
              Custom CRM builds start at {formatCurrencyPrice(2200, currency)} for turnkey API integration, {formatCurrencyPrice(8500, currency)} for Hybrid Next.js/PostgreSQL portals, and {formatCurrencyPrice(15000, currency, "+")} for multi-tenant platforms. Every build ships on fixed milestones into your cloud infrastructure with zero per-seat fees and full source code ownership.
            </p>
          </div>

          {/* 3-Tier Grid — immediate SSR paint without hydration fade delay */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {crmTiers.map((tier) => (
              <div key={tier.name} className="h-full">
                <SpotlightCard
                  className={cn(
                    "h-full rounded-xl border bg-white p-6 md:p-8 transition-all duration-200 [@media(hover:hover)]:hover:-translate-y-0.5",
                    tier.highlight
                      ? "border-brand/50 border-t-[3px] border-t-brand shadow-md"
                      : "border-border/80 shadow-xs"
                  )}
                >
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <p
                        className={cn(
                          "font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
                          tier.highlight ? "text-brand-deep" : "text-ink-tertiary"
                        )}
                      >
                        {tier.badge}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                        {tier.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-medium text-ink-secondary">
                        {tier.timeline}
                      </p>

                      <div className="mt-5 flex items-baseline gap-2 border-t border-border/60 pt-5">
                        <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-foreground">
                          {formatCurrencyPrice(tier.usdPrice, currency, tier.priceSuffix)}
                        </span>
                        <span className="text-xs font-medium text-ink-secondary">
                          {currency} &bull; {tier.cadence}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                        {tier.summary}
                      </p>

                      <div className="mt-6 border-t border-border/70 pt-5">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                          Included architecture deliverables
                        </p>
                        <ul className="mt-3 space-y-2.5 text-sm text-foreground/85">
                          {tier.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5">
                              <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-border/70">
                      <Link
                        href={tier.href}
                        className={cn(
                          "group/btn inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all",
                          tier.highlight
                            ? "bg-brand text-white shadow-xs hover:bg-brand-deep"
                            : "border border-border/80 bg-surface-sunken text-foreground hover:border-brand/40 hover:bg-surface-200"
                        )}
                      >
                        <span>{tier.cta}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                      </Link>
                      {tier.ownershipBadge && (
                        <p className="mt-3 text-center text-xs font-medium text-emerald-800 flex items-center justify-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                          {tier.ownershipBadge}
                        </p>
                      )}
                    </div>
                  </article>
                </SpotlightCard>
              </div>
            ))}
          </div>

          {/* TCO Comparison Table with Source & Calculation Inputs */}
          <section className="mt-14 rounded-xl border border-border/80 bg-white p-6 md:p-10 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-deep">
                  Financial Model (Illustrative Estimate)
                </p>
                <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-foreground">
                  Why a Hybrid Custom CRM Cuts Total Cost of Ownership by 60%+
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Over 36 months, a 20-user team paying typical enterprise CRM seat fees spends {currency === "USD" ? "$77,000 to $123,000+" : "A$118,580 to A$189,420+"}. Replacing seat subscriptions with a Hybrid Custom CRM models an illustrative 3-year total of {currency === "USD" ? "$12,100 to $24,000" : "A$18,630 to A$36,960"}, cutting modeled 3-year cost by 60%+.
                </p>
              </div>

              {/* Highlight Animated Counter Callout */}
              <div className="flex items-center gap-5 rounded-lg border border-emerald-700/20 bg-emerald-50/70 px-5 py-4 shrink-0">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-emerald-800">
                    Illustrative 3-yr reduction
                  </span>
                  <span className="font-display text-3xl font-semibold tabular-nums text-emerald-800">
                    <AnimatedCounter value={60} suffix="%+" /> Est.
                  </span>
                </div>
                <div className="h-10 w-px bg-emerald-700/20" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Modeled Hybrid TCO
                  </span>
                  <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
                    <AnimatedCounter
                      value={currency === "USD" ? 12100 : 18630}
                      prefix={currency === "USD" ? "$" : "A$"}
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Animated Visual 3-Year Cost Comparison Bars */}
            <div className="mt-8 grid gap-5 rounded-lg border border-border/80 bg-surface-sunken p-5 md:grid-cols-2">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span className="font-semibold text-foreground">Salesforce / HubSpot Enterprise (20 Seats / 3 Yrs)</span>
                  <span className="font-mono font-semibold text-ink-secondary shrink-0">
                    {currency === "USD" ? "$77,000 – $123,000+" : "A$118,580 – A$189,420+"}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-sm bg-surface-200">
                  <m.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.85, ease: EASE_PRECISION }}
                    style={{ originX: 0 }}
                    className="h-full w-full rounded-sm bg-foreground/35"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span className="font-semibold text-brand-deep">DigitalX Hybrid Custom CRM (Unlimited Seats / 3 Yrs)</span>
                  <span className="font-mono font-semibold text-emerald-800 shrink-0">
                    {currency === "USD" ? "$12,100 – $24,000" : "A$18,630 – A$36,960"}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-sm bg-surface-200">
                  <m.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 0.22 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.85, delay: 0.15, ease: EASE_PRECISION }}
                    style={{ originX: 0 }}
                    className="h-full w-full rounded-sm bg-emerald-700"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-lg border border-border/80">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border/80 bg-surface-sunken text-xs font-semibold text-foreground">
                    <th scope="col" className="p-4">Cost Category</th>
                    <th scope="col" className="p-4">Legacy Enterprise CRM (Salesforce / HubSpot Pro)</th>
                    <th scope="col" className="p-4 bg-brand/[0.06] text-brand-deep">DigitalX Hybrid Custom CRM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70 text-foreground/85 bg-white">
                  {tcoRows.map((row, idx) => (
                    <m.tr
                      key={row.category}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE_PRECISION }}
                      className="hover:bg-surface-sunken/50 transition-colors"
                    >
                      <td className="p-4 font-semibold text-foreground">{row.category}</td>
                      <td className="p-4 text-ink-secondary font-mono text-xs">{row.legacy}</td>
                      <td className={cn("p-4 font-mono text-xs font-semibold bg-brand/[0.03]", row.winner ? "text-emerald-800" : "text-foreground")}>
                        {row.digitalx}
                      </td>
                    </m.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-ink-secondary leading-relaxed">
              <strong className="text-foreground">Source: {factsData.tcoModel.source}.</strong>{" "}
              <strong className="text-foreground">Calculation inputs:</strong> {factsData.tcoModel.calculationInputs}
            </p>
          </section>

          {/* AEO Direct-Answer Accordions — ALWAYS mounted in SSR HTML DOM */}
          <section className="mt-10 grid gap-4 md:grid-cols-3">
            {aeoBlocks.map((block, index) => {
              const isOpen = openAeoIndices.includes(index);
              const contentId = `aeo-panel-${index}`;
              return (
                <div
                  key={block.question}
                  className="rounded-xl border border-border/80 bg-white overflow-hidden transition-colors hover:border-brand/40 shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleAeoIndex(index)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    className="flex w-full items-start justify-between gap-3 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                  >
                    <h4 className="font-display text-base font-semibold text-foreground">
                      {block.question}
                    </h4>
                    <m.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border/80 bg-surface-sunken text-ink-secondary"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </m.span>
                  </button>
                  <m.div
                    id={contentId}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.22, ease: EASE_PRECISION }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-xs leading-relaxed text-ink-secondary border-t border-border/70 pt-3">
                      {block.answer}
                    </p>
                  </m.div>
                </div>
              );
            })}
          </section>

          {/* Dual CTA Section */}
          <section className="mt-10 rounded-xl border border-border/80 bg-white p-7 md:p-8 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-6 shadow-xs">
            <div className="max-w-xl">
              <h4 className="font-display text-xl font-semibold text-foreground">
                Need a fixed quote for your custom CRM architecture?
              </h4>
              <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                Speak directly with our solutions engineering team. We review your data model and provide a milestone proposal.
              </p>
            </div>
            <div className="mt-5 sm:mt-0 flex flex-wrap justify-center sm:justify-end gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-brand-deep transition-all"
              >
                Book a strategy call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/try-voice-agent"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border/80 bg-surface-sunken px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-200 hover:border-brand/40 transition-all"
              >
                Hear a live AI demo
              </Link>
            </div>
          </section>
        </div>

        {/* AI VOICE & AUTOMATION RETAINERS TAB */}
        <div
          id="tabpanel-retainers"
          role="tabpanel"
          aria-labelledby="tab-retainers"
          aria-hidden={activeTab !== "retainers"}
          className={cn("mt-10", activeTab !== "retainers" && "hidden")}
        >
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-deep">
              Monthly Operational Infrastructure
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              Predictable AI Voice &amp; Automation Retainers
            </h2>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-ink-secondary">
              AI voice and automation retainers range from {currency === "USD" ? "$450/mo" : "A$690/mo"} for missed-call SMS recovery and {currency === "USD" ? "$1,200/mo" : "A$1,850/mo"} for full 24/7 AI receptionists up to {currency === "USD" ? "$2,800/mo" : "A$4,310/mo"} for multi-location operations (+ {RETAINER_SETUP_RANGE_USD} one-time setup). All carrier Twilio telephony usage passes through transparently at 0% markup directly in USD or AUD.
            </p>
          </div>

          {/* Staggered Retainer Grid */}
          <StaggerGroup immediate className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {retainerTiers.map((tier) => (
              <StaggerItem key={tier.name} className="h-full">
                <SpotlightCard
                  className={cn(
                    "h-full rounded-xl border bg-white p-6 md:p-7 transition-all duration-200 [@media(hover:hover)]:hover:-translate-y-0.5",
                    tier.highlight
                      ? "border-brand/50 border-t-[3px] border-t-brand shadow-md"
                      : "border-border/80 shadow-xs"
                  )}
                >
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <p
                        className={cn(
                          "font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
                          tier.highlight ? "text-brand-deep" : "text-ink-tertiary"
                        )}
                      >
                        {tier.highlight ? "Recommended" : "Monthly Retainer"}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-foreground">{tier.name}</h3>
                      <p className="mt-2.5 font-display text-3xl font-semibold tabular-nums text-foreground">
                        {formatRetainerPrice(tier.price)}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium text-brand-deep">
                        {tier.setupFee ? `+ ${tier.setupFee} setup` : `+ ${RETAINER_SETUP_RANGE_USD} one-time setup`}
                      </p>
                      <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">{tier.summary}</p>

                      <ul className="mt-6 space-y-2.5 text-xs md:text-sm text-foreground/85 border-t border-border/70 pt-5">
                        {tier.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-5 border-t border-border/70">
                      <Link
                        href="/contact"
                        className={cn(
                          "inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-all",
                          tier.highlight
                            ? "bg-brand text-white hover:bg-brand-deep shadow-xs"
                            : "border border-border/80 bg-surface-sunken text-foreground hover:bg-surface-200 hover:border-brand/40"
                        )}
                      >
                        {tier.cta}
                      </Link>
                    </div>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-6 rounded-xl border border-border/80 bg-surface-50 px-5 py-3.5 text-center text-xs text-ink-secondary">
            <strong className="text-foreground">+ {RETAINER_SETUP_RANGE_USD} one-time setup depending on CRM &amp; integration scope.</strong>{" "}
            Serving United States and Australian businesses. Pricing displayed in {currency}; Australian clients can be invoiced in AUD with GST-compliant tax documentation upon request.
          </div>

          {/* Carrier Pass-Through Table */}
          <div className="mt-12">{carrierTable}</div>

          {/* Revenue Calculator */}
          <div id="pricing-calculator" className="mt-12 scroll-mt-24">{calculatorNode}</div>
        </div>
      </div>
    </MotionProvider>
  );
}
