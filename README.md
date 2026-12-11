![EXSPEEDITE Open-Source Freight & AI Toolkit](https://exspeedite.com/assets/brand-blast/github-banner-freight-ai-toolkit-1280x640.png)

# EXSPEEDITE Open-Source Freight & AI Toolkit

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/stjmelliott/exspeedite-freight-ai-toolkit/blob/main/examples/exspeedite-freight-ai-live-quickstart.ipynb)
[![Built by EXSPEEDITE](https://img.shields.io/badge/Built%20by-EXSPEEDITE%20(Since%202008)-0f172a.svg)](https://exspeedite.com)
[![License: MIT & CC-BY-4.0](https://img.shields.io/badge/License-MIT%20%7C%20CC--BY--4.0-10b981.svg)](https://opensource.org/licenses/MIT)
[![Zero Dependencies](https://img.shields.io/badge/runtime%20dependencies-0-38bdf8.svg)](https://exspeedite.com/developers)
[![Live MCP v1.5.0](https://img.shields.io/badge/Live%20MCP-v1.5.0%20%7C%2024%20Tools-34d399.svg)](https://exspeedite.com/mcp)
[![Live A2A v1.0](https://img.shields.io/badge/Live%20A2A-v1.0%20JSON--RPC-0ea5e9.svg)](https://exspeedite.com/a2a)
[![llms.txt](https://img.shields.io/badge/AI%20Grounding-llms.txt-f59e0b.svg)](https://exspeedite.com/llms.txt)

Zero-dependency, deterministic ES Modules and open reference datasets built by **EXSPEEDITE** (Exspeedite LLC, Minneapolis, MN — carrier-built enterprise TMS software, CheckPoint app-less GPS tracking, and Pipeline shipper portals for more than 18 years since 2008; founder and transportation systems architect Scott Elliott). *Exspeedite is a Strong Tower company — Exspeedite and Strong Tower Consulting, LLC are part of the same company.*

---

## Complete Open-Source Catalog (8 Packages)

| # | Package | License | Summary | Local Test Command |
|---:|---|---|---|---|
| 1 | [`@exspeedite/freight-mcp-server`](./packages/exspeedite-freight-mcp/) | MIT | Zero-secret MCP v1.5.0 server (`com.exspeedite/freight-tools`): **24 freight & AI 2026 tools**, 6 prompts, 6 resources. | `node packages/exspeedite-freight-mcp/src/index.js --self-test` |
| 2 | [`@exspeedite/freight-edi-x12-parser`](./packages/freight-edi-x12-parser/) | MIT | ANSI ASC X12 freight EDI parser & validator (`204`, `990`, `214`, `210`, `997`, `322`) with TypeScript types. | `npm --prefix packages/freight-edi-x12-parser test` |
| 3 | [`@exspeedite/freight-ifta-calculator`](./packages/freight-ifta-calculator/) | MIT | 58-jurisdiction U.S.–Canada IFTA quarterly fuel tax & exact metric/imperial (`mi`/`km`, `gal`/`L`, `USD`/`CAD`) engine. | `npm --prefix packages/freight-ifta-calculator test` |
| 4 | [`@exspeedite/carrier-fraud-shield-scorer`](./packages/carrier-fraud-shield-scorer/) | MIT | Deterministic **0–100 Carrier Onboarding Fraud Shield** & 10-point PASS/WARN/FAIL compliance scorer. | `node packages/carrier-fraud-shield-scorer/test.mjs` |
| 5 | [`@exspeedite/freight-scale-ticket-engine`](./packages/freight-scale-ticket-engine/) | MIT | Bulk, USDA grain, aggregates, liquid & scrap scale ticket unit-weight rating with **Dockage Protection (Default ON)** & DOT >80k advisory. | `node packages/freight-scale-ticket-engine/test.mjs` |
| 6 | [`@exspeedite/freight-margin-detention-shield`](./packages/freight-margin-detention-shield/) | MIT | Pre-Billing Margin Floor %, `$0`/`$0.01`/Missing-FSC trap detector, and CheckPoint GPS 6-step Detention Proof Packet builder. | `node packages/freight-margin-detention-shield/test.mjs` |
| 7 | [`@exspeedite/tms-voice-policy-gate`](./packages/tms-voice-policy-gate/) | MIT | Deterministic 3-Lock Opt-In (HTTP 403 fail-closed), portal isolation, Safety Rungs 0–3 & Risk Tiers 0–3 policy gate. | `node packages/tms-voice-policy-gate/test.mjs` |
| 8 | [`us-canada-border-gateways-dataset`](./packages/us-canada-border-gateways-dataset/) | CC-BY-4.0 | Frictionless Data Package (CSV/JSON) of 12 U.S.–Canada commercial truck crossings + 4 Canadian ocean/rail ports (CBP/CBSA/UN/LOCODE). | Open CSV/JSON directly |

---

## Live Zero-Auth Endpoints

- **EXSPEEDITE Flagship:** [https://exspeedite.com](https://exspeedite.com)
- **Live Edge MCP Server (Streamable HTTP):** `https://exspeedite.com/mcp` ([Docs](https://exspeedite.com/freight-mcp-server))
- **Live A2A v1.0 JSON-RPC 2.0:** `https://exspeedite.com/a2a` ([Agent Card](https://exspeedite.com/.well-known/agent-card.json))
- **Live Microsoft NLWeb Search:** `https://exspeedite.com/ask` ([Manifest](https://exspeedite.com/.well-known/nlweb.json))
- **LLMs Grounding Index:** [https://exspeedite.com/llms.txt](https://exspeedite.com/llms.txt)
- **OpenAPI 3.1 Spec & Developer Hub:** [https://exspeedite.com/openapi.json](https://exspeedite.com/openapi.json) · [https://exspeedite.com/developers](https://exspeedite.com/developers)

---

## Built by EXSPEEDITE (Since 2008)

- **Company:** Exspeedite LLC (Minneapolis, MN — more than 18 years in enterprise freight transportation technology)
- **Founder & Transportation Systems Architect:** Scott Elliott
- **Corporate Relationship:** Exspeedite is a Strong Tower company (part of the same company as Strong Tower Consulting, LLC).
- **Contact:** `support@exspeedite.com` · `info@exspeedite.com` · `+1-763-244-1373`
