# Day 1 SEO + GEO Sprint Baseline — `digitalx-solutions.com`

**Audit Date:** 2026-11-30  
**Verified GSC Property:** `https://digitalx-solutions.com/` (`siteOwner`)  
**Tools Executed:** `search-console` MCP (`sites_list`, `analytics_query`, `inspection_inspect`, `sitemaps_list`), `chrome-devtools` MCP (`new_page`, `evaluate_script`, `performance_start_trace`, `lighthouse_audit`), live HTTP header checks (`/robots.txt`, `/llms.txt`).

---

## 1. Search Console Baseline

### 1.1 Dataset Summary
- **Last 28 Days (`analytics_query` default window):** `200` queries returned (`1,340` impressions, `3` clicks in query dimension), `100` pages returned, **`62` non-brand queries** with impressions at average position `8–30`.
- **Full Range (`2026-02-01` to `2026-11-29`):** `500` queries returned (`4,380` impressions, `26` clicks in query dimension), `133` pages returned, **`109` non-brand queries** with impressions at average position `8–30`.
- **Sitemap (`sitemaps_list`):** `https://digitalx-solutions.com/sitemap.xml` — Last submitted `2026-10-22T10:59:56.778Z`, last downloaded `2026-11-27T09:57:41.332Z`, **`132` URLs submitted / `0` errors / `0` warnings** *(stale pre-consolidation count; current live sitemap holds 95 URLs and needs re-submission)*.

### 1.2 Top 15 Non-Brand Quick-Win Keywords (Average Position 8–30, Ranked by 28d Impressions)

| # | Query (Non-Brand) | 28d Imp | 28d Avg Pos | Full Range Imp (Feb–Nov) | Full Range Pos | Ranking Page (`analytics_query`) |
|---:|---|---:|---:|---:|---:|---|
| 1 | `ai receptionist for plumbers` | 145 | 28.10 | 159 | 27.86 | `/industries/plumbing-companies` |
| 2 | `ai receptionist for plumbing services` | 48 | 21.56 | 58 | 21.24 | `/industries/plumbing-companies` |
| 3 | `ai receptionist with servicetitan` | 34 | 28.62 | 37 | 27.89 | `/integrations/servicetitan` |
| 4 | `automated call answering trade business` | 32 | 23.75 | 42 | 24.71 | `/insights/after-hours-answer-rate-study` |
| 5 | `ai receptionist software for plumbers 2026` | 29 | 16.55 | 34 | 16.41 | `/industries/plumbing-companies` |
| 6 | `design automation service australia` | 16 | 18.00 | 17 | 17.82 | `/au` |
| 7 | `ai automation bunbury` | 12 | 28.92 | *(below 28d cap)* | — | `/au` |
| 8 | `ai that answers missed calls for plumbers and electricians` | 10 | 12.70 | 10 | 12.70 | `/industries/plumbers-hvac-trades` |
| 9 | `content workflow automation agency australia` | 8 | 24.62 | — | — | `/au` |
| 10 | `ai receptionist for plumbers in lubbock` | 7 | 14.86 | 9 | 15.22 | `/industries/plumbing-companies` |
| 11 | `ai plumber phone assistant` | 7 | 23.57 | 7 | 23.57 | `/industries/plumbing-companies` |
| 12 | `answering service for plumbing companies` | 6 | 27.50 | 6 | 27.50 | `/industries/plumbing-companies` |
| 13 | `ai receptionist for taxi services` | 6 | 28.00 | — | — | `/solutions/ai-voice-agents` |
| 14 | `ai business phone automation near me us us` | 5 | 23.80 | 7 | 28.14 | `/usa` |
| 15 | `custom ai agents perth` | 5 | 25.80 | — | — | `/au` |

**Notable Full-Range Non-Brand Pos 8–30 Queries Not in 28d Top 15:**
- `capi server side tracking` (`90` imp, pos `25.42`, `/insights/server-side-tracking-meta-ads`)
- `accounting and tax lead nurture automation` (`26` imp, pos `14.46`, `/solutions/automated-lead-nurturing`)
- `ai voice automation for business new york us us` (`16` imp, pos `15.69`, `/usa`)
- `ai event booking agent hospitality` (`15` imp, pos `10.53`, `/industries/events-hospitality`)
- `call text solutions` (`15` imp, pos `21.73`, `/solutions/missed-call-text-back`)
- `how much does an ai receptionist cost` (`10` imp, pos `26.50`)
- `ai voice automation for business near me us us` (`9` imp, pos `12.67`, `/usa`)

### 1.3 Top Pages by Impressions

| Page | 28d Imp | 28d Clicks | 28d Pos | Feb–Nov Imp | Feb–Nov Clicks | Feb–Nov Pos |
|---|---:|---:|---:|---:|---:|---:|
| `/industries/plumbing-companies` | 412 | 0 | 26.87 | 472 | 0 | 26.30 |
| `/` | 360 | 6 | 20.11 | 3,090 | 129 | 21.96 |
| `/usa` | 243 | 2 | 20.73 | 1,129 | 8 | 27.13 |
| `/au` | 228 | 1 | 35.47 | 1,112 | 6 | 45.38 |
| `/industries/beauty-wellness` | 193 | 0 | 57.38 | 233 | 0 | 58.16 |
| `/solutions/ai-voice-agents` | 156 | 0 | 38.69 | 660 | 1 | 49.46 |
| `/insights/how-dental-clinic-increased-appointments-32-percent` *(legacy 301)* | 117 | 0 | 53.63 | — | — | — |
| `/solutions/n8n-workflow-automation` | 97 | 0 | 26.42 | 216 | 1 | 28.54 |
| `/insights/ai-voice-receptionist-cost` | 91 | 0 | 12.22 | — | — | — |
| `/solutions/missed-call-text-back` | 91 | 0 | 13.21 | 618 | 10 | 20.69 |
| `/insights/ai-voice-agent-pricing` *(noindex + canonical)* | 82 | 0 | 22.43 | — | — | — |
| `/industries/plumbers-hvac-trades` | 64 | 1 | 18.62 | — | — | — |

### 1.4 URL Inspection Status (`inspection_inspect`)

| URL | Verdict | Coverage State | Canonical (Google / User) | Last Crawl Time (Mobile) | Rich Results |
|---|---|---|---|---|---|
| `/` | `PASS` | Submitted and indexed | `https://digitalx-solutions.com/` (match) | `2026-11-28T06:25:23Z` | Breadcrumbs |
| `/pricing` | `PASS` | Submitted and indexed | `https://digitalx-solutions.com/pricing` (match) | `2026-11-26T06:34:53Z` *(stale)* | Breadcrumbs |
| `/solutions/ai-voice-agents` | `PASS` | Submitted and indexed | `https://digitalx-solutions.com/solutions/ai-voice-agents` (match) | `2026-10-25T03:08:02Z` *(stale 1+ mo)* | Breadcrumbs |
| `/case-studies` | `PASS` | Submitted and indexed | `https://digitalx-solutions.com/case-studies` (match) | `2026-11-22T15:32:26Z` | Breadcrumbs |
| `/insights` | `PASS` | Submitted and indexed | `https://digitalx-solutions.com/insights` (match) | `2026-10-07T01:44:28Z` *(stale ~2 mo)* | Breadcrumbs |

---

## 2. Live Production Verification (`chrome-devtools` MCP)

### 2.1 Live DOM, Header/Footer, Metadata, Tiers & Schema Audit

| Page | Title & OG Parity | H1 | Shared Header / Footer | Tiers / Calculator / Specific Fixes | JSON-LD Observed |
|---|---|---|---|---|---|
| `/` | `Custom CRM Development & AI Automation \| DigitalX Solutions` (title = ogTitle) | `24/7 AI Receptionists, Missed-Call Text-Back & Custom CRMs Built for You` | Nav: `Custom CRMs, Services, Industries, Case Studies, Pricing, Insights, About`; Footer integration strip present on scroll | Hero AI Voice & Custom CRM preview active | `@graph`, `WebSite`, `BreadcrumbList`, `FAQPage` |
| `/pricing` | `Custom CRM & AI Automation Pricing` (`ogTitle`/`twTitle` add `\| DigitalX`) | `Custom CRM Builds & AI Automation Pricing` | Identical header nav (`Case Studies`, no `Work`); Footer integration strip loads once scrolled past `cv-auto` | All 4 tiers (`$450/mo`, `$1,200/mo`, `$2,800/mo`, `Custom` + `$1,500`–`$4,500+` setup) & `"Monthly Inbound Calls"` calculator (no `"Copy Embed Code"`) live — **but `#tabpanel-retainers` has `display: none` (`hidden`) on initial load until `#tab-retainers` is clicked** | `@graph`, `WebSite`, `BreadcrumbList`, `Service` (`OfferCatalog` with `$2,200`, `$8,500`, `$15,000`, `$450`, `$1,200`, `$2,800`), `FAQPage` |
| `/solutions/ai-voice-agents` | `AI Receptionist Australia \| 24/7 AI Voice Agent \| DigitalX` (`title` = `ogTitle` = `twTitle`) | `AI Receptionist for Australian and US Service Businesses` | Identical header & footer strip | Above-fold `"20s AI Trade Intake Preview"` (`/demos/plumbing-companies/turn-0.mp3`), all 4 tiers + setup + AUD GST note, `"Call Data Processing & AU/US Compliance"` + disclaimer live — **but still renders 2 redirecting case-study cards (`/case-studies/automation-home-services`, `/case-studies/automation-healthcare-clinic`) + duplicate `<h3>Client name withheld</h3>` + `400` console error on click** | `@graph`, `WebSite`, `BreadcrumbList`, `Service` (`$450`, `$1,200`, `$2,800`, `Scale` no bogus `497`), `FAQPage`, `HowTo` |
| `/insights` | `AI Voice, Automation & CRM Insights \| DigitalX Solutions` (`title` = `ogTitle` = `twTitle`, double suffix fixed) | `Practical notes on growth engineering and delivery systems.` | Identical header & footer strip | Lists 26 non-noindex articles starting with the 2 new Nov 29 guides | `@graph`, `WebSite`, `BreadcrumbList`, `ItemList`, `Blog` |

### 2.2 Core Web Vitals & Lighthouse Scores

-Note: `pagespeed_analyze` hit the free-tier API daily quota (`~100/day`); CrUX field metrics show `n/a – no data for this page in CrUX`. All lab CWV below were directly recorded via Chrome DevTools `performance_start_trace`, `evaluate_script` `PerformanceObserver`, and `lighthouse_audit` (`mobile`).*

| Page | Desktop Trace LCP | Desktop TTFB / Render Delay | Desktop Trace CLS | Observed Interaction INP (`maxInpObserved`) | Mobile Lighthouse Scores | Mobile Lighthouse Failed Audits |
|---|---:|---:|---:|---:|---|---|
| `/` | **256 ms** | 63 ms / 194 ms | **0.00** | **0 ms** (`#hero-tab-voice` click, 316 ms settle) | Acc `96` / BP `100` / SEO `100` / Agentic `67` | 3 color contrast nodes (`#bc4812` on cream `4.21–4.49:1`); WhatsApp `aria-label` mismatch; `llms-txt` (`score: 0`) |
| `/pricing` | **337 ms** | 66 ms / 271 ms | **0.00** | **0 ms** (`#tab-retainers` click, 406 ms settle) | Acc `100` / BP `100` / SEO `100` / Agentic `67` | WhatsApp `aria-label` mismatch; `llms-txt` (`score: 0`) |
| `/solutions/ai-voice-agents` | **462 ms** | 63 ms / 398 ms | **0.00** | **0 ms** (audio button click, 259 ms settle; logged `400` resource error) | Acc `97` / BP `100` / SEO `100` / Agentic `54` | **Mobile CLS `0.204` (FAIL)**; 8 color contrast nodes (`3.89–4.48:1`); WhatsApp `aria-label` mismatch; `llms-txt` (`score: 0`) |
| `/insights` | — | — | — | — | Acc `100` / BP `100` / SEO `100` / Agentic `67` | WhatsApp `aria-label` mismatch; `llms-txt` (`score: 0`) |

---

## 3. GEO Check (`/robots.txt`, `/llms.txt`, and Citability)

- **`/robots.txt` AI Crawler Policy (`200 OK`):** Explicitly declares `Allow: /` and `Allow: /api/og` (disallowing `/api/` and `/admin/`) for **`GPTBot`**, **`OAI-SearchBot`**, **`ChatGPT-User`**, **`ClaudeBot`**, **`Claude-SearchBot`**, **`PerplexityBot`**, **`Perplexity-User`**, **`Google-Extended`**, **`meta-externalagent`**, **`Bytespider`**, **`Applebot-Extended`**, **`Amazonbot`**, **`cohere-ai`**, and **`DuckAssistBot`**, plus `Sitemap: https://digitalx-solutions.com/sitemap.xml`. Live HTTP checks with `GPTBot`, `ClaudeBot`, `PerplexityBot`, and `OAI-SearchBot` UAs all returned **`200 OK`**.
- **`/llms.txt` Header Issue:** Returns `200 OK` with Markdown `# DigitalX Solutions` H1, **but serves `Content-Type: text/plain; charset=utf-8`**, and Chrome Lighthouse's `llms-txt` check scores **`0`** across all 4 tested URLs (`Agentic Browsing` capped at `54`–`67`).
- **Citation Readiness on `/solutions/ai-voice-agents`:**
  - DOM contains `1,866` words across `38` headings with answer-first sections (`Technical Definition`, `How much does an AI voice receptionist cost?`, `Call Data Processing & AU/US Compliance Architecture`).
  - **Gap:** **`0` self-contained paragraphs fall into the `134–167` word citability sweet spot** (`26` main paragraphs inspected are `15–60` words each), and duplicate `<h3>Client name withheld</h3>` headings weaken entity attribution. *(Local `citability_scorer.py` failed to run because `geo-seo-claude` Python `requirements.txt` deps are not installed; metrics above come directly from live DevTools DOM extraction.)*

---

## 4. Exact Day 2 Fixes to Execute Next

1. **Fix Mobile CLS (`0.204` → `< 0.1`) on `/solutions/ai-voice-agents`:** Lock fixed `min-height` containers on the Hero above-the-fold `AudioCallPreview` card and client-rendered slots in `src/app/solutions/[slug]/page.tsx`.
2. **Debug Console `400` Error on `/solutions/ai-voice-agents`:** Inspect Network tab during audio playback / analytics beacon on `/solutions/ai-voice-agents` and eliminate the `400` response.
3. **Remove Legacy Redirecting Case-Study Cards & Fix Card H3s on `/solutions/ai-voice-agents`:** Filter out legacy redirecting items (`automation-home-services`, `automation-healthcare-clinic`) from `results` on `/solutions/ai-voice-agents` so only canonical `/case-studies/dental-clinic`, `/case-studies/plumbing-contractor`, and `/case-studies/advisory-practice` show — and render distinct vertical titles (`Healthcare & Dental Clinics`, `Plumbing & Trade Services`, `Accounting & Professional Services`) as `<h3>` instead of duplicate `Client name withheld`.
4. **Fix Lighthouse `llms-txt` Check (`Agentic Browsing`) & Contrast/ARIA Warnings:** Set `Content-Type: text/markdown; charset=utf-8` for `/llms.txt` in `next.config.ts` and validate against Lighthouse's `llms-txt` spec; fix the WhatsApp `aria-label` mismatch in `FooterContactLinks`, `text-foreground/55` contrast (`3.89:1`) in `solutions/[slug]/page.tsx`, and step-badge contrast (`4.48:1`).
5. **Re-submit Sitemap & Request GSC Indexing + Optimize Pos 8–30 Quick Wins:** Re-submit `https://digitalx-solutions.com/sitemap.xml` (`95` URLs replacing `132`) and request indexing for `/solutions/ai-voice-agents`, `/insights`, and `/pricing`; optimize `/industries/plumbing-companies`, `/industries/plumbers-hvac-trades`, `/integrations/servicetitan`, `/insights/after-hours-answer-rate-study`, and `/au` for the top 15 quick-win keywords above, and expand 2–3 core answer passages on `/solutions/ai-voice-agents` to `134–167` words.
