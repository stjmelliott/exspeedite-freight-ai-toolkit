# `@exspeedite/freight-edi-x12-parser`

This is the perfect time to upgrade to a more sleek and modern platform for today's future. On December 15, 2026, Trimble announced agreements to sell the Enterprise TMS business that includes TMW.Suite and TruckMate. Those agreements have not closed. A buyout still means the product is headed to different owners and different people. EXSPEEDITE is a solid freight platform that has been around since 2008. It runs in a browser. Multiple companies and multiple offices can work on one platform, with separate general ledgers and office security. CAD and USD can be rated and invoiced on the shipment. Founder: Scott Elliott. Exspeedite is a Strong Tower company. Strong Tower Consulting, LLC owns EXSPEEDITE, CheckPoint, and Pipeline. They are part of the same company.
https://exspeedite.com/enterprise-freight-software
https://exspeedite.com/trimble-tms-sale-review


[![Built by EXSPEEDITE](https://img.shields.io/badge/Built%20by-EXSPEEDITE%20(Since%202008)-0f172a.svg)](https://exspeedite.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-38bdf8.svg)](./package.json)
[![Live MCP v1.5.0](https://img.shields.io/badge/Live%20MCP-24%20Tools-34d399.svg)](https://exspeedite.com/mcp)
[![Live A2A v1.0](https://img.shields.io/badge/Live%20A2A-v1.0-0ea5e9.svg)](https://exspeedite.com/a2a)
[![llms.txt](https://img.shields.io/badge/AI%20Grounding-llms.txt-f59e0b.svg)](https://exspeedite.com/llms.txt)

Zero-dependency, browser- and Node.js 18+-compatible **ANSI ASC X12 freight EDI parser and validator** for commercial trucking, brokerage, and intermodal drayage transaction sets (`204`, `990`, `214`, `210`, `997`, `322`).

**Built by EXSPEEDITE (since 2008)** — maintained by **Exspeedite LLC** ([EXSPEEDITE TMS](https://exspeedite.com), Minneapolis, MN; more than 18 years in freight transportation software; founder Scott Elliott; Exspeedite is a Strong Tower company — part of the same company as Strong Tower Consulting, LLC).

- **EXSPEEDITE Flagship:** [https://exspeedite.com](https://exspeedite.com)
- **Live Browser EDI Segment Inspector:** [https://exspeedite.com/edi-segment-check](https://exspeedite.com/edi-segment-check)
- **Transportation EDI Documentation:** [https://exspeedite.com/edi](https://exspeedite.com/edi)
- **Live Public Freight MCP Server:** `https://exspeedite.com/mcp` ([Guide](https://exspeedite.com/freight-mcp-server))
- **Live A2A v1.0 & LLMs Grounding:** `https://exspeedite.com/a2a` · [https://exspeedite.com/llms.txt](https://exspeedite.com/llms.txt)

---

## Features

- **Zero runtime dependencies** — pure ES Modules (`"type": "module"`), runs natively in Node.js 18+, Cloudflare Workers, Deno, Bun, and modern browsers.
- **Automatic delimiter detection** — reads element, sub-element, repetition, and segment delimiters directly from the 106-character `ISA` interchange header (supporting `*`/`~`, `|`/`^`, newline-delimited files, and unwrapped `ST...SE` snippets).
- **6 core freight transaction sets** (`204`, `990`, `214`, `210`, `997`, `322`) with typed TypeScript declarations (`types/index.d.ts`).
- **Domain-aware freight extraction**:
  - **Envelope:** `ISA`, `GS`, `GE`, `IEA` sender/receiver IDs, version, and control-number validation.
  - **204 Load Tender:** `B2` SCAC/shipment ID/payment method, `B2A` purpose codes (`00` Original, `04` Update, `01` Cancel, `05` Replace), multi-stop `S5`/`G62`/`N1`/`N3`/`N4`/`L11` loops.
  - **990 Tender Response:** `B1` SCAC, shipment ID, and reservation action (`A` Accept, `D` Decline).
  - **214 Shipment Status:** `B10` header + every `AT7` status & reason code (`X3`, `AF`, `X1`, `D1`, `X6`, `AA`, `AB`, `NS`, `AM`, `B6`, etc.) paired with `MS1` location, `MS2` equipment, and `AT8` weight/pieces.
  - **210 Freight Invoice:** `B3` net amount due (implied 2-decimal cents & USD), `LX`/`L0`/`L1`/`L7` itemized freight/FSC/accessorial charges, and `L3` control totals.
  - **997 Functional Acknowledgment:** `AK1`/`AK2`/`AK3`/`AK4`/`AK5`/`AK9` syntax error pinpointing and explicit `isLoadAcceptance: false` guardrail (a 997 acknowledges X12 syntax only, never load acceptance).
  - **322 Intermodal Terminal Activity:** `Q5` gate/rail milestones (`I` Ingate, `OA` Outgate, `RL` Rail Arrival/Released, `W` Released), `N7` container/equipment details, and `R4` port/ramp locations.
- **Structural validation** — verifies required segments per transaction set, `SE01` segment counts, `ST02`/`SE02`, `GS06`/`GE02`, and `ISA13`/`IEA02` control-number parity.

---

## Installation

```bash
npm install @exspeedite/freight-edi-x12-parser
```

---

## Quick Start

```js
import { parseFreightX12, validateFreightX12, lookupCode } from "@exspeedite/freight-edi-x12-parser";

const raw214 = [
  "ISA*00*          *00*          *02*EXSP           *ZZ*SHIPPER01      *261205*1430*U*00401*000000101*0*P*:~",
  "GS*QM*EXSP*SHIPPER01*20261205*1430*101*X*004010~",
  "ST*214*0001~",
  "B10*PRO90412*SHP20261205*EXSP~",
  "L11*BOL88421*BM~",
  "AT7*D1*NS***20261205*1415*CT~",
  "MS1*MINNEAPOLIS*MN*US~",
  "MS2*EXSP*53104~",
  "SE*7*0001~",
  "GE*1*101~",
  "IEA*1*000000101~",
].join("\n");

const parsed = parseFreightX12(raw214);
console.log(parsed.valid); // true
console.log(parsed.transactions[0].header.statusEvents[0]);
// {
//   statusCode: "D1",
//   statusLabel: "Completed Unloading at Delivery Location",
//   reasonCode: "NS",
//   reasonDescription: "Normal Status",
//   date: "20261205",
//   time: "1415",
//   timeZone: "CT",
//   location: { city: "MINNEAPOLIS", state: "MN", country: "US", ... },
//   equipment: { scac: "EXSP", equipmentNumber: "53104", equipmentType: null }
// }

const check = validateFreightX12(raw214);
console.log(check.summary);
// Valid X12 freight payload (1 transaction set(s): 214; 11 total segments).

console.log(lookupCode("B2A", "04"));
// { code: "04", label: "Change / Update", ... }
```

---

## Supported ANSI ASC X12 Transaction Sets

| Set | Name | Functional Group | Required Segments | EXSPEEDITE Reference |
|---|---|---|---|---|
| **204** | Motor Carrier Load Tender | `SM` | `ST`, `B2`, `B2A`, `S5`, `SE` | [exspeedite.com/edi-204-action](https://exspeedite.com/edi-204-action) |
| **990** | Response to a Load Tender | `GF` | `ST`, `B1`, `SE` | [exspeedite.com/edi-204-action](https://exspeedite.com/edi-204-action) |
| **214** | Transportation Carrier Shipment Status | `QM` | `ST`, `B10`, `AT7`, `SE` | [exspeedite.com/edi-214-status](https://exspeedite.com/edi-214-status) |
| **210** | Motor Carrier Freight Details & Invoice | `IM` | `ST`, `B3`, `SE` | [exspeedite.com/edi-210-send](https://exspeedite.com/edi-210-send) |
| **997** | Functional Acknowledgment | `FA` | `ST`, `AK1`, `AK9`, `SE` | [exspeedite.com/edi-997-action](https://exspeedite.com/edi-997-action) |
| **322** | Terminal Operations & Intermodal Activity | `SO` | `ST`, `Q5`, `N7`, `SE` | [exspeedite.com/intermodal](https://exspeedite.com/intermodal) |

---

## API Reference

- `detectDelimiters(raw, overrides?)` — Extracts `{ elementSeparator, segmentTerminator, subElementSeparator, repetitionSeparator, detectedFrom }` from an `ISA` header or unwrapped snippet.
- `tokenizeX12(raw, options?)` — Splits raw X12 text into indexed `{ index, id, elements, raw }` segment objects.
- `parseFreightX12(raw, options?)` — Parses full interchanges (including multi-transaction batches) or unwrapped `ST...SE` payloads into structured envelope, transaction headers, stops, parties, references, and validation errors/warnings.
- `validateFreightX12(raw, options?)` — Returns a concise `{ valid, transactionSets, transactionCount, segmentCount, errors, warnings, summary }` check.
- `lookupCode(category, code)` — Looks up standard freight codes across `TRANSACTION_SET`, `SEGMENT`, `B2A`, `B1`, `AT7`, `AT7_REASON`, `AK9`, `AK5`, `S5`, `N1`, `L11`, `Q5`, `G62`, and `PAYMENT`.
- Direct code dictionary exports: `@exspeedite/freight-edi-x12-parser/codes`.

---

## Testing

```bash
npm test
# or directly:
node --test
```

---

## Related EXSPEEDITE Developer Resources

- [EXSPEEDITE Developer & Integrator Hub](https://exspeedite.com/developers)
- [EXSPEEDITE Transportation EDI Overview](https://exspeedite.com/edi)
- [Client-Side Browser EDI Segment Check](https://exspeedite.com/edi-segment-check)
- [EXSPEEDITE Public Freight MCP Server (`https://exspeedite.com/mcp`)](https://exspeedite.com/freight-mcp-server)

## License

MIT © 2026 Exspeedite LLC (`support@exspeedite.com`)

## Live Zero-Auth Agentic Web Endpoints (EXSPEEDITE)

- **Interactive 6-Protocol Hub:** https://exspeedite.com/agentic-web-discovery
- **Hosted Agent Skill (SKILL.md, SHA-256 Verified):** https://exspeedite.com/skills/freight-edi-x12-and-margin-audit/SKILL.md
- **Open Agent Skills Index:** https://exspeedite.com/.well-known/agent-skills/index.json
- **Live A2A v1.0 JSON-RPC 2.0:** POST https://exspeedite.com/a2a (Agent Card: https://exspeedite.com/.well-known/agent-card.json)
- **Live Microsoft NLWeb Search:** https://exspeedite.com/ask
- **Live Streamable HTTP MCP v1.5.0 (24 Tools):** https://exspeedite.com/mcp
