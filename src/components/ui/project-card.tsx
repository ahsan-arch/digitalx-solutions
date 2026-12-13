import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2 } from "lucide-react";
import { ClientProject } from "@/data/facts";

interface ProjectCardProps {
  project: ClientProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  // Map tools to their SVG logo paths (only third-party vendor platforms)
  const toolLogos: Record<string, string> = {
    "AI Voice Agent": "/logos/elevenlabs.svg",
    Twilio: "/logos/twilio.svg",
    GoHighLevel: "/logos/gohighlevel.svg",
    "Google Calendar": "/logos/google-calendar.svg",
    HubSpot: "/logos/hubspot.svg",
    Cliniko: "/logos/cliniko.svg",
    "n8n Workflow Automation": "/logos/n8n.svg",
    "Meta CAPI": "/logos/meta.svg",
    Stripe: "/logos/stripe.svg",
  };

  const clientDisplayName = project.client;
  const hasLogoPermission = !!project.logoFile;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-xs hover:border-brand/30 transition-all">
      <div>
        {/* Header: Client Identity & Industry */}
        <div className="flex items-center justify-between gap-4 border-b border-border/80 pb-5">
          <div className="flex items-center gap-3">
            {hasLogoPermission ? (
              <div className="flex h-10 w-24 shrink-0 items-center rounded-lg bg-surface-sunken px-2">
                <Image
                  src={project.logoFile!}
                  alt={`${clientDisplayName} client logo`}
                  width={96}
                  height={40}
                  className="max-h-8 w-auto object-contain"
                  style={{ maxHeight: "32px", width: "auto" }}
                />
              </div>
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand font-semibold text-sm">
                <Building2 className="h-5 w-5" />
              </div>
            )}
            <div>
              <h3 className="font-display text-base font-semibold text-foreground">
                {project.industry}
              </h3>
              <span className="sr-only"> — </span>
              <p className="text-xs font-medium text-foreground/70">
                {clientDisplayName}
              </p>
            </div>
          </div>

          <span className="text-xs font-medium text-foreground/80 shrink-0">
            {project.status || "Case Study"}
          </span>
        </div>

        {/* Problem & Solution */}
        <div className="mt-5 space-y-3">
          <div>
            <span className="font-mono text-[11px] font-medium text-foreground/70">
              Operational Challenge
            </span>
            <p className="mt-1 text-sm text-foreground/80 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div>
            <span className="font-mono text-[11px] font-medium text-foreground/70">
              System Deployed
            </span>
            <p className="mt-1 text-sm text-foreground leading-relaxed font-medium">
              {project.whatWasBuilt}
            </p>
          </div>
        </div>

        {/* Outcome */}
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-mono text-[10px] font-medium text-emerald-700">
                {"source" in project && project.source ? project.source : "Outcome"}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-emerald-900 leading-relaxed">
                {project.measurableResult}
              </p>
            </div>
          </div>
        </div>

        {/* Tools Deployed */}
        <div className="mt-5">
          <span className="font-mono text-[11px] font-medium text-foreground/70">
            Tools &amp; Infrastructure
          </span>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2">
            {project.toolsUsed.map((tool) => {
              const logo = toolLogos[tool];
              return (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/80"
                >
                  {logo && (
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white/95 p-0.5">
                      <Image
                        src={logo}
                        alt={`${tool} logo`}
                        width={14}
                        height={14}
                        className="h-3.5 w-3.5 object-contain"
                        style={{ width: "14px", height: "14px" }}
                      />
                    </span>
                  )}
                  {tool}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Result & CTA */}
      <div className="mt-6 border-t border-border/80 pt-4 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-foreground/70">
          Full technical architecture
        </span>
        <span className="sr-only"> — </span>
        <Link
          href={`/case-studies/${project.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface-sunken px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-brand/30 hover:text-brand"
        >
          Read {project.industry.split(/[,&]/)[0].trim()} Study <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
