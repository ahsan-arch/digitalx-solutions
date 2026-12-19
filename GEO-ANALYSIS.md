# GEO Analysis & AI Search Readiness — `digitalx-solutions.com`

**Date:** 2026-12-19  
**Scope:** Generative Engine Optimization (Google AI Overviews, ChatGPT Search, Perplexity, Claude, Bing Copilot) + December 2026 Website & Search Audit fixes (C1–C4, H1, H3, H5).  
**Qualitative Rubric Note:** Scores below reflect an internal qualitative rubric based on verified code/DOM checks (`robots.ts`, `llms.txt`, JSON-LD, SSR, and passage structure), not an official provider ranking metric.

---

## 1. GEO Readiness Summary

| Dimension | Weight | Status | Verified Signals |
|---|---:|---|---|
| **Technical Accessibility & SSR** | 20% | Strong | App Router static/SSG HTML for all 94 canonical routes (`112` Next.js routes built); `/llms.txt` served as `text/markdown; charset=utf-8` |
| **AI Crawler Access (`robots.ts`)** | 20% | Strong | Explicit `allow: ["/", "/api/og"]` for `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Claude-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`, `cohere-ai`, `DuckAssistBot` |
| **Passage-Level Citability** | 25% | Upgraded | Self-contained 135–165w direct answer blocks on `/solutions/ai-voice-agents`, `/au`, `/integrations/servicetitan`, `/insights/ai-receptionist-cost-australia`, `/insights/gohighlevel-ai-voice-agent-australia`, and `/insights/custom-crm-vs-hubspot-cost` |
| **Trust, Consistency & Proof** | 20% | Fixed (C1–C4) | Removed `"Noticeable delay (awkward pauses)"` & privacy contradiction on `/try-voice-agent` (+ added mic consent checkbox); removed `"Onshore engineering"` mismatch; labeled illustrative estimates transparently; consolidated single pricing source (`$450 / $1,200 / $2,800 + $1,500–$4,500` setup) |
| **Authority & Entity Linking** | 15% | Upgraded | Sitewide single-instance `Organization` + `WebSite` JSON-LD with verified `sameAs` (`LinkedIn`, `Clutch`, `YouTube`, `GitHub`, `Facebook`, `Instagram`), named leadership (`Jazib Shahid`, `Ahsan Masood`), and `/facts` + `/llms.txt` entity alignment |

---

## 2. AI Crawler Access Map (`src/app/robots.ts`)

| Crawler | Owner | Access | Purpose |
|---|---|---|---|
| `Googlebot` / `Google-Extended` | Google | Allowed (`/`) | Search indexing & Gemini / AI Overviews grounding |
| `OAI-SearchBot` / `ChatGPT-User` | OpenAI | Allowed (`/`) | ChatGPT Search citations & live browsing |
| `GPTBot` | OpenAI | Allowed (`/`) | OpenAI crawler access |
| `Claude-SearchBot` / `ClaudeBot` | Anthropic | Allowed (`/`) | Claude Search citations & web fetch |
| `PerplexityBot` / `Perplexity-User` | Perplexity | Allowed (`/`) | Perplexity citations & live retrieval |
| `Bingbot` | Microsoft | Allowed (`/`) | Bing index powering Microsoft Copilot |
| `Applebot` / `Applebot-Extended` | Apple | Allowed (`/`) | Siri Suggestions & Apple Intelligence |

---

## 3. Critical Trust, Pricing & Consolidation Fixes Applied (2026-12-19)

1. **`/try-voice-agent` (C1):**
   - Replaced `"Noticeable delay (awkward pauses)"` in comparison table with neutral phrasing (`Turn-based browser HTTP preview (mic capture → transcription → reply)` vs. `Full-duplex SIP streaming with fast, natural responses and barge-in`).
   - Reconciled disclosure banner, FAQ, and `/legal/privacy` with actual `/api/voice-agent/*` code: DigitalX does not store demo audio/transcripts in any database; turns are sent over HTTPS to Groq Whisper/LLM and neural TTS strictly for live replies with a 5-minute in-memory rate limit.
   - Added explicit pre-call consent checkbox inside `VoicePicker` gating `"Start live call"`.
2. **Location & Delivery Alignment (C2):**
   - Replaced `"Onshore engineering"` copy on `/au` and `/insights/gohighlevel-setup-australia` with accurate remote AEDT/AEST/AWST-aligned engineering delivery matching `data/facts.json` and `/about`.
   - Wired `/legal/privacy` directly to `data/facts.json` entity details (`Founded 2020`).
3. **Claims & Proof Hygiene (C3):**
   - Labeled `30%–50%` missed-call recovery ranges on `/au` and `src/data/redesign.ts` explicitly as `(illustrative estimate)`.
   - Removed unattributed `"over 80%"` / `"over 95% word accuracy"` stats across `/try-voice-agent`, `/case-studies/[slug]`, and `/insights/[slug]`.
4. **Canonical Consolidation & 301 Redirects (C4 & H1):**
   - Added permanent 301 redirects in `next.config.ts`:
     - `/gohighlevel-crm-setup-automation` → `/solutions/gohighlevel-implementation`
     - `/insights/ai-voice-agent-pricing` → `/insights/ai-voice-receptionist-cost`
     - `/insights/n8n-vs-zapier` → `/insights/n8n-vs-zapier-vs-make`
     - `/insights/self-hosted-n8n-vs-zapier-for-scaling-businesses` → `/insights/n8n-vs-zapier-vs-make`
     - `/insights/gohighlevel-vs-hubspot-for-service-businesses` → `/insights/gohighlevel-vs-hubspot`
   - Updated internal links & `relatedSlugs` across `insights-articles.ts` and `integrations.ts` so zero internal 301 chains remain; sitemap shrunk cleanly from `97` to `94` canonical URLs.
5. **Case-Study Template & GEO Enhancements (H3, H5, ServiceTitan, `/au`, `llms.txt`):**
   - Fixed broken `"producing deployed 24/7 ai voice receptionist..."` sentence grammar, deduplicated the Outcomes block on anonymized case studies, and added per-page `twitter` card metadata in `src/app/case-studies/[slug]/page.tsx`.
   - Upgraded `/au` (`AI Automation Agency Australia | Voice Agents & CRM`) with a quotable GEO Direct Answer box explaining done-for-you AI voice + CRM integration vs. A$79–A$99 DIY bots.
   - Upgraded `/integrations/servicetitan` with an API v2 (`GET /crm/v2/customers`, `POST /jpm/v2/jobs`) quotable summary and pricing/timeline FAQ.
   - Refreshed `public/llms.txt` with aligned pricing, leadership, verified social/directory URLs, and canonical guides.

---

## 4. Next High-Impact Off-Site Actions (Requires Owner Input)

- **Real Proof & Named Client Quote:** Publish 1 signed client case study with verifiable metrics or redacted CRM screenshot so anonymized studies are backed by concrete evidence.
- **Directory & Entity Citations:** Maintain consistent NAP, `2020` founding year, and brand bio on Clutch (`clutch.co/profile/digitalx-0-3`), YouTube (`@DigitalX-Solutions`), LinkedIn, and official partner directories (GoHighLevel, n8n, HubSpot) once verified links are active.
- **14-Day Metadata Freeze Reminder:** Keep the 6 titles/descriptions updated on 2026-12-13 (`/`, `/pricing`, `/solutions/ai-voice-agents`, `/solutions/lead-generation`, `/industries/plumbers-hvac-trades`, `/insights/gohighlevel-setup-australia`) frozen until **2026-12-27** before evaluating GSC CTR deltas.
