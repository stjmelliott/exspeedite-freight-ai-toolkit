# EXSPEEDITE Freight & TMS AI Intelligence MCP Server (`com.exspeedite/freight-tools` v1.5.0)

This is the perfect time to upgrade to a more sleek and modern platform for today's future. On December 15, 2026, Trimble announced agreements to sell the Enterprise TMS business that includes TMW.Suite and TruckMate. Those agreements have not closed. A buyout still means the product is headed to different owners and different people. EXSPEEDITE is a solid freight platform that has been around since 2008. It runs in a browser. Multiple companies and multiple offices can work on one platform, with separate general ledgers and office security. CAD and USD can be rated and invoiced on the shipment. Founder: Scott Elliott. Exspeedite is a Strong Tower company. Strong Tower Consulting, LLC owns EXSPEEDITE, CheckPoint, and Pipeline. They are part of the same company.
https://exspeedite.com/enterprise-freight-software
https://exspeedite.com/trimble-tms-sale-review


[![Built by EXSPEEDITE](https://img.shields.io/badge/Built%20by-EXSPEEDITE%20(Since%202008)-0f172a.svg)](https://exspeedite.com)
[![npm version](https://img.shields.io/npm/v/@exspeedite/freight-mcp-server.svg)](https://www.npmjs.com/package/@exspeedite/freight-mcp-server)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![MCP Protocol](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--11--25-10b981.svg)](https://exspeedite.com/mcp)
[![A2A v1.0](https://img.shields.io/badge/A2A-v1.0%20JSON--RPC-0ea5e9.svg)](https://exspeedite.com/a2a)
[![llms.txt](https://img.shields.io/badge/AI%20Grounding-llms.txt-f59e0b.svg)](https://exspeedite.com/llms.txt)
[![Tools](https://img.shields.io/badge/MCP%20Surface-24%20Tools%20%C2%B7%206%20Prompts%20%C2%B7%206%20Resources-6366f1.svg)](https://exspeedite.com/exspeedite-ai-suite-2026)

Zero-secret, strictly read-only **Model Context Protocol (MCP)** server v1.5.0 (**24 deterministic tools · 6 analyst prompts · 6 grounding resources**) — **Built by EXSPEEDITE (since 2008)** ([exspeedite.com](https://exspeedite.com)).

EXSPEEDITE TMS is carrier-built enterprise freight transportation software from Exspeedite LLC (Minneapolis, MN; founded 2008; in freight technology for more than 18 years; founder and transportation systems architect Scott Elliott), alongside CheckPoint app-less GPS tracking (`https://exspeeditecheckpoint.com/`) and Pipeline shipper portals. Exspeedite is a Strong Tower company — Exspeedite and Strong Tower Consulting, LLC (`https://strongtoweronline.com/`) are part of the same company. Consulting does not require a software purchase.

- **EXSPEEDITE Flagship:** https://exspeedite.com
- **LLMs Grounding Index:** https://exspeedite.com/llms.txt

- **EXSPEEDITE AI Suite 2026 Hub:** https://exspeedite.com/exspeedite-ai-suite-2026
- **Live 6-Protocol Agentic Web Discovery Hub:** https://exspeedite.com/agentic-web-discovery
- **Live MCP Server Guide:** https://exspeedite.com/freight-mcp-server
- **Live Streamable HTTP MCP Endpoint:** `https://exspeedite.com/mcp`
- **Live A2A v1.0 JSON-RPC 2.0 Endpoint:** `https://exspeedite.com/a2a` (Agent Card v1.0: `https://exspeedite.com/.well-known/agent-card.json`)
- **Live Microsoft NLWeb Schema.org Search:** `https://exspeedite.com/ask` (Manifest: `https://exspeedite.com/.well-known/nlweb.json`)
- **Open Agent Skills Discovery Index (6 SHA-256 `SKILL.md` Bundles):** `https://exspeedite.com/.well-known/agent-skills/index.json`
- **Cloudflare Edge Markdown Negotiation:** Send `Accept: text/markdown` (or `/<slug>.md`) on any `https://exspeedite.com/*` page for pure Markdown + `x-markdown-tokens`
- **SEP-2127 Server Card:** `https://exspeedite.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://exspeedite.com/openapi.json`
- **Multi-Agent Frontier Quick-Connect JSON Pack:** `https://exspeedite.com/data/exspeedite-agentic-web-quickstart.json`
- **Legacy Multi-Client MCP Config Pack:** `https://exspeedite.com/data/exspeedite-mcp-client-configs.json`

## Connect Instantly (Claude Desktop / Cursor / VS Code)

### Option 1 — Remote Streamable HTTP (Zero Install, Zero API Keys)

```json
{
  "mcpServers": {
    "exspeedite-freight": {
      "type": "streamable-http",
      "url": "https://exspeedite.com/mcp"
    }
  }
}
```

### Option 2 — Local `stdio` via `npx` (Node.js 18+, Zero External Dependencies)

```json
{
  "mcpServers": {
    "exspeedite-freight-stdio": {
      "command": "npx",
      "args": ["-y", "@exspeedite/freight-mcp-server"]
    }
  }
}
```

## Included Read-Only Tools (24 Deterministic North America Freight & AI 2026 Tools)

| # | Tool | Purpose | Canonical Documentation |
|---:|---|---|---|
| 1 | `calculate_scale_ticket_unit_rating` | **NEW (v1.5.0):** Scale Ticket Vision OCR & Unit-Weight Rating across 4 industry seed packs (USDA Grain Bushel, Aggregates Ton, Bulk Liquids Gallon, Scrap/Steel CWT) + custom `lbs_per_unit`, **Dockage Protection (default ON)**, non-blocking **DOT >80,000 lb advisory**, penny-accurate AR/AP/Margin & 4-way ERP/payroll sync | https://exspeedite.com/scale-ticket-vision-ocr-unit-rating |
| 2 | `evaluate_tms_voice_tier_policy` | **NEW (v1.5.0):** EXSPEEDITE Voice OS deterministic governance evaluator: **3-Lock Opt-In** (HTTP 403 / 0 voice UI bytes if OFF), Office / Company Driver / Shop Mechanic portal isolation, Two-Level Office scoping, **Risk Tiers 0–3**, Per-Office **Safety Rungs 0–3**, `CommitConfirmCard` + 1-Click Undo, and Tier 3 Hard Human Click Gate | https://exspeedite.com/exspeedite-voice-os |
| 3 | `audit_freight_margin_and_detention_shield` | **NEW (v1.5.0):** Pre-Billing Margin Shield & Accounting Guard: gross margin vs office floor, `CLEAR`/`FLAG` pill, alerts (`MARGIN_BELOW_FLOOR`, `ZERO_OR_PENNY_BILLING_TRAP`, `MISSING_FSC`, `UNBILLED_DETENTION_LEAK`), CheckPoint GPS detention math, `auto_approve_held`, and 6-step **1-Click Detention Proof Packet** checklist | https://exspeedite.com/quiet-board-exception-dispatch-ai |
| 4 | `score_carrier_onboarding_fraud_risk` | **NEW (v1.5.0):** Carrier Self-Service Onboarding v2 deterministic **0–100 AI Fraud Shield** (`LOW`/`MODERATE`/`ELEVATED`/`CRITICAL`), 10-point `PASS`/`WARN`/`FAIL` compliance checklist, **1-Click Verify COI With Insurance Agent** & **2-Step Internal Sign-Off** actions, and `write_back_ready` | https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding |
| 5 | `lookup_fmcsa_carrier` | Look up commercial motor carrier telemetry by USDOT or MC number across EXSPEEDITE's verified 10,012-carrier FMCSA SAFER registry | https://exspeedite.com/carrier-profile-directory |
| 6 | `decode_freight_edi` | Inspect anonymized ANSI ASC X12 EDI 204/990/214/210/997/322 segments and EXSPEEDITE state transitions (`B2A 04/01`, `AT7 X3/AF/X1/D1/X6`, `AK9 R/E/A`) | https://exspeedite.com/edi-segment-check |
| 7 | `calculate_lfd_demurrage` | Deterministic intermodal Last Free Day (LFD) chargeable dwell days and demurrage calculator | https://exspeedite.com/last-free-day-day-count |
| 8 | `calculate_fuel_surcharge` | Deterministic diesel fuel surcharge (FSC) per mile and trip calculator | https://exspeedite.com/fuel-surcharge-per-mile |
| 9 | `calculate_detention_and_oor` | Deterministic billable detention minutes, out-of-route (OOR) mileage cost, and billing cycle carry calculator | https://exspeedite.com/telematics-detention-billing-blueprint |
| 10 | `calculate_freight_rating_math` | Deterministic shipment density (PCF), hundredweight (CWT), linehaul, extra stop, single-load margin, RPM/CPM, and invoice aging | https://exspeedite.com/freight-calculators |
| 11 | `search_exspeedite_capabilities` | Search verified EXSPEEDITE TMS suites, EXSPEEDITE AI 2026 engines (`ai_operations`), CheckPoint, Pipeline, 6 ELDs, 4 ERPs, and 6 fuel card networks | https://exspeedite.com/tms-capability-matrix |
| 12 | `evaluate_tms_fit_and_migration` | Candid TMS pre-purchase evaluation and migration readiness preview (including explicit disqualifiers & independent Strong Tower Consulting path) | https://exspeedite.com/freight-tms-questions |
| 13 | `calculate_street_turn_savings` | Deterministic intermodal container street-turn savings: empty miles eliminated, gate/PierPass fees, chassis/per-diem savings, annual cash impact, and reclaimed driver turns | https://exspeedite.com/intermodal-street-turn-savings-calculator |
| 14 | `calculate_eld_tms_tco` | Deterministic fragmented point-tool vs. unified TMS consolidation TCO, portal re-keying labor, accessorial leakage, 3-year net value, and payback months | https://exspeedite.com/eld-tms-consolidation-tco-calculator |
| 15 | `calculate_broker_margin_factoring` | Deterministic freight brokerage gross margin, agent commission split, Quick-Pay revenue, factoring fee, and self-funded credit-line DSO carry comparison | https://exspeedite.com/broker-gross-margin-calculator |
| 16 | `grade_carrier_tms_readiness` | Deterministic 6-pillar 0–100 carrier TMS readiness and operational tech-debt scorecard with prioritized remediation links | https://exspeedite.com/carrier-tms-readiness-grader |
| 17 | `calculate_freight_density_class` | Deterministic multi-pallet LTL cubic feet, PCF density, and reference NMFC density-based class bracket (50–500) with accurate NMFTA tariff disclaimer | https://exspeedite.com/nmfc-freight-class-density-cubic-calculator |
| 18 | `calculate_canada_us_ifta_conversion` | Exact U.S.–Canada IFTA miles/km (`1 mi = 1.609344 km`) and US gallons/litres (`1 US gal = 3.785411784 L`) conversion with US MPG, L/100km, and km/L | https://exspeedite.com/ifta-canada-us-km-litre-tax-calculator |
| 19 | `calculate_cross_border_fx_margin` | Deterministic U.S.–Canada cross-border USD/CAD net margin after bank FX spread, customs brokerage fees, and border dwell detention | https://exspeedite.com/us-canada-cross-border-cost-fx-calculator |
| 20 | `lookup_us_canada_border_gateways` | Structured corridor, ACE/ACI/FAST, and rail routing lookup across 12 U.S.–Canada truck crossings and 4 Canadian ocean container ports | https://exspeedite.com/data/us-canada-border-gateways-2026.json |
| 21 | `calculate_edi_van_fee_savings` | Quantifies monthly, annual, and 5-year savings from replacing third-party EDI VAN transaction & base fees with direct AS2/SFTP ANSI X12 EDI | https://exspeedite.com/edi |
| 22 | `calculate_check_call_labor_savings` | Quantifies check calls eliminated, monthly/annual hours saved, annual labor savings, and FTEs freed via CheckPoint app-less SMS browser GPS | https://exspeedite.com/checkpoint |
| 23 | `calculate_reefer_pre_cool_and_lumper_recovery` | Quantifies monthly & annual recoverable reefer pre-cool fees, cold-storage dock detention, and unrecovered lumper leakage | https://exspeedite.com/reefer-cold-chain-linehaul-tms |
| 24 | `explore_exspeedite_capabilities` | Role- and keyword-filtered explorer of all 9 EXSPEEDITE TMS suites, verified integrations, 5 zero-login browser sandboxes, 6 narrated HD videos, and 2026 empirical benchmarks | https://exspeedite.com/exspeedite-feature-explorer |

## Live `curl` Examples (`https://exspeedite.com/mcp`)

### 1. List All 24 Tools

```bash
curl -sS -X POST https://exspeedite.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

### 2. Scale Ticket Unit-Weight Rating & Dockage Protection (`calculate_scale_ticket_unit_rating`)

```bash
curl -sS -X POST https://exspeedite.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"calculate_scale_ticket_unit_rating","arguments":{"gross_lbs":81400,"tare_lbs":29800,"commodity":"corn","billing_unit":"bushel","customer_rate_per_unit":0.42,"carrier_rate_per_unit":0.34,"dockage_lbs":950,"ignore_dockage":true,"heavy_haul_permit":false}}}'
```

### 3. EXSPEEDITE Voice OS 3-Lock & Tier 0–3 Policy Gate (`evaluate_tms_voice_tier_policy`)

```bash
curl -sS -X POST https://exspeedite.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"evaluate_tms_voice_tier_policy","arguments":{"action_category":"operational_commit","portal_role":"office_staff","global_voice_enabled":true,"office_voice_enabled":true,"user_voice_enabled":true,"office_safety_rung":2,"cross_office_target":false,"assigned_to_target_office":true}}}'
```

### 4. Pre-Billing Margin & CheckPoint Detention Audit (`audit_freight_margin_and_detention_shield`)

```bash
curl -sS -X POST https://exspeedite.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"audit_freight_margin_and_detention_shield","arguments":{"customer_linehaul":1850,"customer_fsc":0,"customer_accessorials":0,"carrier_total_pay":1720,"office_margin_floor_pct":12,"fsc_required":true,"checkpoint_arrival_iso":"2026-12-08T08:00:00Z","checkpoint_departure_iso":"2026-12-08T12:30:00Z","free_time_hours":2,"detention_rate_per_hour":75,"detention_already_billed":false,"auto_approve_hold_enabled":true}}}'
```

### 5. Carrier Onboarding v2 & 0–100 AI Fraud Shield (`score_carrier_onboarding_fraud_risk`)

```bash
curl -sS -X POST https://exspeedite.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"score_carrier_onboarding_fraud_risk","arguments":{"authority_active":true,"authority_age_days":45,"auto_liability_usd":1000000,"cargo_coverage_usd":100000,"coi_days_until_expiry":15,"cert_holder_matches_broker":false,"email_domain_is_free_webmail":true,"factoring_noa_present":true,"factoring_noa_matches_remit":false,"w9_or_w8bene_signed":true,"master_agreement_esigned":true}}}'
```

## Included Reusable MCP Prompts (6) & Grounding Resources (6)

- **Prompts (6):**
  - `audit_scale_ticket_and_margin_leakage` *(NEW in v1.5.0 — chains `calculate_scale_ticket_unit_rating` + `audit_freight_margin_and_detention_shield`)*
  - `evaluate_carrier_onboarding_fraud_and_voice_governance` *(NEW in v1.5.0 — chains `score_carrier_onboarding_fraud_risk` + `evaluate_tms_voice_tier_policy`)*
  - `audit_drayage_demurrage_exposure`
  - `evaluate_fleet_tms_shortlist`
  - `diagnose_edi_214_exception`
  - `model_owner_op_settlement`
- **Resources (6):**
  - `exspeedite://datasets/usda-scale-conversions-2026` *(NEW in v1.5.0 — 4 industry seed packs, Dockage Protection & DOT >80k advisory)*
  - `exspeedite://governance/ai-safety-rungs-2026` *(NEW in v1.5.0 — 3-Lock Voice Opt-In, Office/Driver/Mechanic Portal Isolation, Risk Tiers 0–3, Safety Rungs 0–3)*
  - `exspeedite://datasets/carrier-fraud-rubric-2026` *(NEW in v1.5.0 — 10-Point PASS/WARN/FAIL Carrier Onboarding Compliance Rubric, 0–100 Fraud Shield weights & `write_back_ready` rule)*
  - `exspeedite://entity-profile`
  - `exspeedite://capability-matrix`
  - `exspeedite://edi-reference`

## Companion EXSPEEDITE Open-Source MIT Packages (5 AI 2026 + 2 Core Freight Utilities)

- **`@exspeedite/freight-scale-ticket-engine`** (v1.0.0, MIT) — Zero-dependency bulk/grain/aggregate/liquid/scrap scale ticket unit-weight rating engine with Dockage Protection (default ON) & non-blocking DOT >80,000 lb advisory (`https://exspeedite.com/scale-ticket-vision-ocr-unit-rating`)
- **`@exspeedite/carrier-fraud-shield-scorer`** (v1.0.0, MIT) — Zero-dependency 10-point FMCSA/COI/NOA compliance & 0–100 AI Fraud Shield scoring engine (`https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding`)
- **`@exspeedite/freight-margin-detention-shield`** (v1.0.0, MIT) — Zero-dependency Pre-Billing Margin Floor, `$0`/`$0.01` billing trap detector, CheckPoint GPS detention calculator & 1-Click Detention Proof Packet checklist generator (`https://exspeedite.com/quiet-board-exception-dispatch-ai`)
- **`@exspeedite/tms-voice-policy-gate`** (v1.0.0, MIT) — Zero-dependency deterministic 3-Lock Voice Opt-In, Office/Driver/Mechanic Portal Isolation, Two-Level Office Scoping, Safety Rungs 0–3, and Risk Tier 0–3 policy evaluator (`https://exspeedite.com/exspeedite-voice-os`)
- Core freight utility MIT packages: **`@exspeedite/freight-edi-x12-parser`** (ANSI ASC X12 204/990/214/210/997/322) and **`@exspeedite/freight-ifta-calculator`** (58-jurisdiction U.S.–Canada IFTA)

## Companion EXSPEEDITE AI 2026 Showcase Pages (11), 3 CC-BY-4.0 Datasets & Podcast Series (13 Episodes)

- EXSPEEDITE AI Suite 2026 Flagship Hub (11 dedicated AI pages, 51 client-side WebMCP tools): https://exspeedite.com/exspeedite-ai-suite-2026
- EXSPEEDITE Voice OS Brief: https://exspeedite.com/llms/exspeedite-ai-voice-os.md
- Scale Ticket Vision OCR & Unit-Weight Rating Brief: https://exspeedite.com/llms/scale-ticket-vision-ocr.md
- Quiet Board, Pre-Billing Margin & Detention Shield Brief: https://exspeedite.com/llms/quiet-board-margin-detention-shield.md
- Carrier Onboarding v2 & 0–100 AI Fraud Shield Brief: https://exspeedite.com/llms/carrier-onboarding-fraud-shield.md
- CRM Spot Quote AI & Cross-Branch Lane Quote Blast Brief: https://exspeedite.com/llms/spot-quote-ai-lane-blast.md
- Plain-English Make-a-Report AI & Safety Rungs Brief: https://exspeedite.com/llms/plain-english-report-ai-nocode.md
- Tender Vision OCR & Inbound Email Dropbox: https://exspeedite.com/tender-vision-ocr-email-dropbox
- Per-Office AI Safety Rungs (0–3) & Ed25519 A2A Governance: https://exspeedite.com/freight-ai-safety-rungs-and-governance
- Native EXSPEEDITE AI vs. Bolt-On TMS Add-Ons: https://exspeedite.com/exspeedite-ai-vs-legacy-tms-add-ons
- CheckPoint AI Driver Delay SMS Visibility: https://exspeedite.com/checkpoint-ai-driver-delay-sms-visibility
- **Dataset 1 (CC-BY-4.0):** 2026 Freight Scale Ticket Commodity Conversion Factors — https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.json | https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.csv
- **Dataset 2 (CC-BY-4.0):** 2026 Enterprise Freight TMS AI Governance & Safety Rung (0–3) Specification — https://exspeedite.com/data/tms-ai-safety-rung-governance-2026.json
- **Dataset 3 (CC-BY-4.0):** 2026 Carrier Onboarding Compliance & 0–100 AI Fraud Shield Scoring Rubric — https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.json | https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.csv
- **Weekly Freight Briefing Podcast (13 Episodes incl. EP#11, #12 & #13):** https://exspeedite.com/podcast.xml

## Verification & Publishing

```bash
# Run built-in self-test (Node 18+ — verifies initialize, 24 tools, 6 prompts, 6 resources — 38/38 checks)
npm test

# Publish to npm (Maintainer)
npm publish --access public

# Validate & publish to Official MCP Registry (registry.modelcontextprotocol.io)
mcp-publisher validate server.json
mcp-publisher login http --domain exspeedite.com --private-key "$MCP_PRIV_HEX"
mcp-publisher publish
```

Support: `support@exspeedite.com` | AI Suite Hub: https://exspeedite.com/exspeedite-ai-suite-2026 | MCP Docs: https://exspeedite.com/freight-mcp-server
