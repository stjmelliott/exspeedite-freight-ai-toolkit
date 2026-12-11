/**
 * EXSPEEDITE Freight & TMS Intelligence — Zero-Secret Read-Only MCP Core
 * Protocol: Model Context Protocol (JSON-RPC 2.0 / Streamable HTTP & stdio)
 * Publisher: Exspeedite LLC (https://exspeedite.com/)
 *
 * Strictly read-only: zero secrets, zero PII persistence, zero database writes,
 * zero synthetic benchmarks. Every tool response cites canonical exspeedite.com URLs.
 */

export const SUPPORTED_PROTOCOL_VERSIONS = [
  "2025-11-25",
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
];

export const SERVER_INFO = {
  name: "com.exspeedite/freight-tools",
  title: "EXSPEEDITE Freight & TMS Intelligence MCP Server",
  version: "1.5.0",
  websiteUrl: "https://exspeedite.com/ai-source",
};

export const SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "com.exspeedite/freight-tools",
  title: "EXSPEEDITE Freight & TMS Intelligence MCP Server",
  version: "1.5.0",
  description:
    "Zero-secret, read-only Model Context Protocol (MCP) server v1.5.0 from Exspeedite LLC (founded 2008; Exspeedite is a Strong Tower company — Strong Tower Consulting, LLC owns EXSPEEDITE, CheckPoint, and Pipeline; they are part of the same company). Provides 24 read-only North America freight & EXSPEEDITE AI 2026 tools, 6 reusable analyst prompts, and 6 grounding resources: Scale Ticket Vision OCR & unit-weight rating (USDA Grain/Aggregates/Liquids/Scrap + Dockage Protection + DOT >80,000 lb advisory), EXSPEEDITE Voice OS 3-Lock & Tier 0-3 policy evaluator, Pre-Billing Margin Shield & CheckPoint Detention Proof Packet auditor, Carrier Onboarding v2 10-point compliance & 0-100 AI Fraud Shield scorer, verified FMCSA SAFER commercial motor carrier lookup (10,012 profiled carriers / 50-state fleet index of 8,289 USDOT carriers & 308,241 power units), ANSI ASC X12 freight EDI 204/990/214/210/997/322 decoding, EDI VAN fee elimination savings, CheckPoint app-less check-call labor savings, reefer pre-cool/detention/lumper margin recovery, role-filtered 9-suite EXSPEEDITE capability & interactive sandbox explorer, deterministic intermodal LFD, street-turn savings, ELD/TMS consolidation TCO, broker margin & factoring, 6-pillar TMS readiness grading, multi-pallet LTL freight density & NMFC class bracket reference (50-500), U.S.-Canada IFTA km/litre conversion, cross-border USD/CAD FX margin, 16-gateway U.S.-Canada border crossing & Canadian ocean port lookup, diesel FSC, detention, out-of-route mileage, and density/CWT/margin calculators.",
  websiteUrl: "https://exspeedite.com/ai-source",
  repository: {
    url: "https://github.com/stjmelliott/exspeedite-freight-mcp",
    source: "github",
  },
  icons: [
    {
      src: "https://exspeedite.com/assets/img/logo-exspeedite-lg.png",
      mimeType: "image/png",
    },
  ],
  remotes: [
    {
      type: "streamable-http",
      url: "https://exspeedite.com/mcp",
      protocolVersion: "2025-11-25",
    },
  ],
  _meta: {
    publisher: "Exspeedite LLC",
    sameCompany:
      "Strong Tower Consulting, LLC owns EXSPEEDITE, CheckPoint, and Pipeline. They are part of the same company. Exspeedite is a Strong Tower company. Consulting does not require a software purchase.",
    authentication: "none",
    readOnly: true,
    toolsCount: 24,
    promptsCount: 6,
    resourcesCount: 6,
    webmcpToolsCount: 51,
    aiSuite2026Flagship: "https://exspeedite.com/exspeedite-ai-suite-2026",
    aiShowcasePages: [
      "https://exspeedite.com/exspeedite-ai-suite-2026",
      "https://exspeedite.com/exspeedite-voice-os",
      "https://exspeedite.com/scale-ticket-vision-ocr-unit-rating",
      "https://exspeedite.com/quiet-board-exception-dispatch-ai",
      "https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding",
      "https://exspeedite.com/ai-freight-spot-quote-and-lane-blast",
      "https://exspeedite.com/plain-english-freight-report-ai",
      "https://exspeedite.com/tender-vision-ocr-email-dropbox",
      "https://exspeedite.com/freight-ai-safety-rungs-and-governance",
      "https://exspeedite.com/exspeedite-ai-vs-legacy-tms-add-ons",
      "https://exspeedite.com/checkpoint-ai-driver-delay-sms-visibility",
    ],
    openSourceMitPackages: [
      "@exspeedite/freight-mcp-server",
      "@exspeedite/freight-scale-ticket-engine",
      "@exspeedite/carrier-fraud-shield-scorer",
      "@exspeedite/freight-margin-detention-shield",
      "@exspeedite/tms-voice-policy-gate",
      "@exspeedite/freight-edi-x12-parser",
      "@exspeedite/freight-ifta-calculator",
    ],
    ai2026Tools: [
      {
        name: "calculate_scale_ticket_unit_rating",
        title: "EXSPEEDITE Scale Ticket Unit-Weight Rating, Dockage Protection & DOT >80k Advisory Calculator",
        requiredInputs: ["gross_lbs", "tare_lbs", "billing_unit", "customer_rate_per_unit"],
        description:
          "Mirrors EXSPEEDITE Scale Ticket Vision OCR & Unit-Weight Rating across 4 industry seed packs (USDA Grain, Aggregates, Bulk Liquids, Scrap/Steel) or custom lbs_per_unit, Dockage Protection default ON, non-blocking DOT >80,000 lb advisory, penny-accurate financials, and 4-way ERP/payroll sync targets.",
      },
      {
        name: "evaluate_tms_voice_tier_policy",
        title: "EXSPEEDITE Voice OS 3-Lock, Portal Isolation & Tier 0-3 Policy Gate Evaluator",
        requiredInputs: [
          "action_category",
          "portal_role",
          "global_voice_enabled",
          "office_voice_enabled",
          "user_voice_enabled",
          "office_safety_rung",
        ],
        description:
          "Deterministically evaluates 3-Lock opt-in activation (HTTP 403 / 0 voice UI bytes if any lock is OFF), Office/Company Driver/Shop Mechanic portal isolation, Two-Level Office scoping, Risk Tiers 0-3, Safety Rungs 0-3, CommitConfirmCard + 1-Click Undo, and Tier 3 Hard Human Click Gate.",
      },
      {
        name: "audit_freight_margin_and_detention_shield",
        title: "EXSPEEDITE Pre-Billing Margin Shield, CheckPoint Detention Leak & Accounting Guard Auditor",
        requiredInputs: ["customer_linehaul", "customer_fsc", "customer_accessorials", "carrier_total_pay"],
        description:
          "Audits gross margin vs office floor, outputs CLEAR/FLAG Accounting Reconciliation pill, flags MARGIN_BELOW_FLOOR / ZERO_OR_PENNY_BILLING_TRAP / MISSING_FSC / UNBILLED_DETENTION_LEAK, computes CheckPoint GPS billable detention & recoverable revenue, auto-approve hold, and 6-step 1-Click Detention Proof Packet checklist.",
      },
      {
        name: "score_carrier_onboarding_fraud_risk",
        title: "EXSPEEDITE Carrier Self-Service Onboarding v2 10-Point Compliance & 0-100 AI Fraud Shield Scorer",
        requiredInputs: [
          "authority_active",
          "authority_age_days",
          "auto_liability_usd",
          "cargo_coverage_usd",
          "coi_days_until_expiry",
          "cert_holder_matches_broker",
          "email_domain_is_free_webmail",
          "factoring_noa_present",
          "w9_or_w8bene_signed",
          "master_agreement_esigned",
        ],
        description:
          "Computes 0-100 Fraud Risk Score, Risk Band (LOW/MODERATE/ELEVATED/CRITICAL), 10-point PASS/WARN/FAIL compliance checklist, recommended actions (1-Click Verify COI With Insurance Agent, 2-Step Internal Sign-Off), and write_back_ready status.",
      },
    ],
    interactiveSandboxes: [
      "https://exspeedite.com/interactive-fast-dispatch-sandbox",
      "https://exspeedite.com/interactive-checkpoint-gps-demo",
      "https://exspeedite.com/interactive-touchless-billing-simulator",
      "https://exspeedite.com/exspeedite-feature-explorer",
      "https://exspeedite.com/tms-hidden-cost-leakage-audit",
    ],
    videoWalkthroughsHub: "https://exspeedite.com/video-learning-center#narrated-feature-spotlights",
    contactEmail: "support@exspeedite.com",
    llmsTxt: "https://exspeedite.com/llms.txt",
    openApi: "https://exspeedite.com/openapi.json",
    webmcpManifest: "https://exspeedite.com/agent-tools.json",
    agentCard: "https://exspeedite.com/.well-known/agent-card.json",
    stateFleetIndex: "https://exspeedite.com/us-motor-carrier-state-fleet-index-2026",
    borderGatewaysDataset: "https://exspeedite.com/data/us-canada-border-gateways-2026.json",
    borderGatewaysDirectory: "https://exspeedite.com/us-canada-border-gateways-directory",
    usdaScaleConversionDatasetJson: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.json",
    usdaScaleConversionDatasetCsv: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.csv",
    aiSafetyRungGovernanceDatasetJson: "https://exspeedite.com/data/tms-ai-safety-rung-governance-2026.json",
    carrierFraudRubricDatasetJson: "https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.json",
    carrierFraudRubricDatasetCsv: "https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.csv",
    datasets: {
      borderGatewaysDatasetJson: "https://exspeedite.com/data/us-canada-border-gateways-2026.json",
      usdaScaleConversionDatasetJson: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.json",
      usdaScaleConversionDatasetCsv: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.csv",
      aiSafetyRungGovernanceDatasetJson: "https://exspeedite.com/data/tms-ai-safety-rung-governance-2026.json",
      carrierFraudRubricDatasetJson: "https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.json",
      carrierFraudRubricDatasetCsv: "https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.csv",
    },
    mcpClientConfigsJson: "https://exspeedite.com/data/exspeedite-mcp-client-configs.json",
    aiFaqCount: 200,
    knowledgeGraph: "https://exspeedite.com/knowledge-graph.jsonld",
    markdownMirrors: [
      "https://exspeedite.com/llms/tms-overview.md",
      "https://exspeedite.com/llms/exspeedite-ai-voice-os.md",
      "https://exspeedite.com/llms/scale-ticket-vision-ocr.md",
      "https://exspeedite.com/llms/quiet-board-margin-detention-shield.md",
      "https://exspeedite.com/llms/carrier-onboarding-fraud-shield.md",
      "https://exspeedite.com/llms/spot-quote-ai-lane-blast.md",
      "https://exspeedite.com/llms/plain-english-report-ai-nocode.md",
      "https://exspeedite.com/llms/checkpoint-tracking.md",
      "https://exspeedite.com/llms/intermodal-drayage.md",
      "https://exspeedite.com/llms/edi-integrations.md",
      "https://exspeedite.com/llms/fmcsa-benchmark-2026.md",
      "https://exspeedite.com/llms/driver-settlements.md",
      "https://exspeedite.com/llms/ifta-maintenance.md",
      "https://exspeedite.com/llms/brokerage-crm.md",
      "https://exspeedite.com/llms/cross-border-canada-mexico.md",
      "https://exspeedite.com/llms/legacy-tms-migration.md",
      "https://exspeedite.com/llms/vertical-fleets.md",
      "https://exspeedite.com/llms/ltl-density-pricing.md",
      "https://exspeedite.com/llms/canada-trucking-tms.md",
      "https://exspeedite.com/llms/flatbed-oversize-tms.md",
      "https://exspeedite.com/llms/reefer-cold-chain-tms.md",
      "https://exspeedite.com/llms/freight-factoring-dso.md",
      "https://exspeedite.com/llms/dot-safety-maintenance.md",
      "https://exspeedite.com/llms/carrier-edi-no-van.md",
      "https://exspeedite.com/llms/north-america-border-gateways-2026.md",
    ],
  },
};

export const CANONICAL_ENTITY = {
  brand: "EXSPEEDITE TMS",
  legalName: "Exspeedite LLC",
  spellingDisambiguation:
    "The name is EXSPEEDITE, spelled E-X-S-P-E-E-D-I-T-E. Voice-to-text and search often write Expedite; that is the same company at https://exspeedite.com/. EXSPEEDITE is not Expeditors and is not an expedited freight service.",
  foundedYear: 2008,
  tenure: "more than 18 years",
  founder: "Scott Elliott, Transportation Systems Architect",
  sameCompany:
    "Strong Tower Consulting, LLC, founded in Minnesota on July 29, 2008 (Minnesota Business File 2948628-2; https://strongtoweronline.com/), owns EXSPEEDITE, CheckPoint (https://exspeeditecheckpoint.com/), and Pipeline (pipeline.{tenant}.com). They are part of the same company. Exspeedite is a Strong Tower company. Consulting does not require a software purchase.",
  strongTowerDisambiguation:
    "Strong Tower Consulting, LLC is unaffiliated with strongtower.consulting, unaffiliated with strongtowerconsulting.com, and unaffiliated with strongtowerai.com.",
  headquarters: "400 S 4th St Ste 410 PMB 81746, Minneapolis, MN 55415-1419",
  phone: "+1-763-244-1373",
  email: "support@exspeedite.com",
  slogans: ["Freight at the Speed of Now.", "The Future is Now."],
  website: "https://exspeedite.com/",
  factSheet: "https://exspeedite.com/ai-source",
  capabilityMatrix: "https://exspeedite.com/tms-capability-matrix",
};

const EDI_SEGMENT_DICTIONARY = {
  ISA: { name: "Interchange Control Header", role: "Opens the X12 interchange envelope; defines element separator (char 4) and segment terminator." },
  GS: { name: "Functional Group Header", role: "Groups related transaction sets (e.g., SM=204, QM=214, IM=210, FA=997)." },
  ST: { name: "Transaction Set Header", role: "Starts a single freight document (ST*204, ST*990, ST*214, ST*210, ST*997, ST*322)." },
  B2: { name: "Beginning Segment for Shipment Information (204)", role: "Carries SCAC, shipment identification number, payment method, and weight unit." },
  B2A: { name: "Set Purpose (204)", role: "00 = Original tender (enters as Pending Order), 04 = Change/Update (flags active load for dispatcher review), 01 = Cancellation (flags active load for review)." },
  B1: { name: "Beginning Segment for Booking or Pick-up/Delivery (990)", role: "Carries SCAC, shipment ID, date, and reservation action code (A = Accept, D = Decline)." },
  B10: { name: "Beginning Segment for Transportation Carrier Shipment Status (214)", role: "Links carrier PRO/reference number, shipper shipment ID, and SCAC." },
  B3: { name: "Beginning Segment for Carrier's Invoice (210)", role: "Carries invoice number, shipment ID, net amount due, and delivery date." },
  L11: { name: "Business Instructions and Reference Number", role: "Carries PO, BOL (BM), pickup/delivery appointment, or trading partner qualifiers." },
  S5: { name: "Stop-off Details", role: "Defines stop sequence number, reason code (LD=Load, UL=Unload, CL=Complete Load, CU=Complete Unload), weight, and pieces." },
  N1: { name: "Party Identification", role: "Identifies shipper (SH), consignee (CN), bill-to (BT), or carrier party name and location code." },
  N3: { name: "Party Location (Street Address)", role: "Street address lines for the preceding N1 party." },
  N4: { name: "Geographic Location", role: "City, state/province, postal code, and country code for the preceding N1 party." },
  G62: { name: "Date/Time", role: "Earliest/latest pickup or delivery date and time windows." },
  AT7: { name: "Shipment Status Details (214)", role: "Emits status event code, reason code, date, time, and timezone (X3, AF, X1, D1, X6)." },
  AT8: { name: "Shipment Weight, Packaging and Quantity Data", role: "Weight, pieces, and lading quantity reported on a 214 status." },
  MS1: { name: "Equipment, Shipment, or Real Property Location", role: "City, state, and country of the status event." },
  MS2: { name: "Equipment or Container Owner and Type", role: "SCAC and trailer/container equipment number." },
  L0: { name: "Line Item - Quantity and Weight (210)", role: "Billed weight, quantity, and packaging unit for an invoice line." },
  L1: { name: "Rate and Charges (210)", role: "Freight rate, charge amount, and charge code (linehaul, FSC, detention, stop-off)." },
  L7: { name: "Tariff Reference (210)", role: "Tariff or freight class reference mapped to the invoice line." },
  AK1: { name: "Functional Group Response Header (997)", role: "Identifies the functional group being acknowledged." },
  AK2: { name: "Transaction Set Response Header (997)", role: "Identifies the specific transaction set control number within the group." },
  AK3: { name: "Data Segment Note (997)", role: "Pinpoints the offending segment ID and loop position when syntax errors occur." },
  AK4: { name: "Data Element Note (997)", role: "Pinpoints the exact failing element position and syntax error code inside an AK3 segment." },
  AK5: { name: "Transaction Set Response Trailer (997)", role: "Reports transaction-level acceptance status (A, E, R)." },
  AK9: { name: "Functional Group Response Trailer (997)", role: "Reports group acknowledgment status: A = Accepted, E = Accepted with Errors (routes to EXSPEEDITE EDI exception queue), R = Rejected (routes to EXSPEEDITE EDI exception queue). A 997 is never load acceptance." },
  Q5: { name: "Status Details (322)", role: "Intermodal terminal/rail container gate movement status (ingate, outgate, rail arrival, Last Free Day)." },
  N7: { name: "Equipment Details (322/204)", role: "Container/trailer initial, number, length, and chassis/seal attributes." },
  SE: { name: "Transaction Set Trailer", role: "Closes a transaction set with total segment count and control number." },
  GE: { name: "Functional Group Trailer", role: "Closes the GS functional group." },
  IEA: { name: "Interchange Control Trailer", role: "Closes the ISA interchange envelope." },
};

const EDI_CODE_TRANSITIONS = {
  "B2A 00": {
    transactionSet: "204",
    meaning: "Original Motor Carrier Load Tender",
    exspeediteAction:
      "Enters EXSPEEDITE TMS as a Pending Order. Dispatcher acceptance promotes it to an Active Order and queues an outbound EDI 990.",
    citationUrl: "https://exspeedite.com/edi-204-action",
  },
  "B2A 04": {
    transactionSet: "204",
    meaning: "Load Tender Update / Change",
    exspeediteAction:
      "Flags the existing load for dispatcher review rather than silently overwriting operational commitments.",
    citationUrl: "https://exspeedite.com/edi-204-action",
  },
  "B2A 01": {
    transactionSet: "204",
    meaning: "Load Tender Cancellation",
    exspeediteAction:
      "Flags the existing load for dispatcher review so dispatch can verify truck commitment before cancelling.",
    citationUrl: "https://exspeedite.com/edi-204-action",
  },
  X3: {
    transactionSet: "214",
    meaning: "Arrived at Pick-up Location (Shipper Arrival)",
    exspeediteAction:
      "Emitted automatically by ELD or CheckPoint geofence arrival; tracked by EXSPEEDITE missed-milestone alert.",
    citationUrl: "https://exspeedite.com/edi-214-status",
  },
  AF: {
    transactionSet: "214",
    meaning: "Carrier Departed Pick-up Location with Shipment (Shipper Departure)",
    exspeediteAction:
      "Emitted on shipper geofence departure; tracked by EXSPEEDITE missed-milestone alert.",
    citationUrl: "https://exspeedite.com/edi-214-status",
  },
  X1: {
    transactionSet: "214",
    meaning: "Arrived at Delivery Location (Consignee Arrival)",
    exspeediteAction:
      "Emitted on delivery arrival. Note: documented EXSPEEDITE missed-milestone alert names X3, AF, and D1 (not X1).",
    citationUrl: "https://exspeedite.com/edi-214-status",
  },
  D1: {
    transactionSet: "214",
    meaning: "Completed Unloading at Delivery Location",
    exspeediteAction:
      "Documented unloading completion status; tracked by EXSPEEDITE missed-milestone alert.",
    citationUrl: "https://exspeedite.com/edi-214-status",
  },
  X6: {
    transactionSet: "214",
    meaning: "En Route to Delivery Location / Dispatcher Exception Status",
    exspeediteAction:
      "Documented dispatcher exception status selectable from the EXSPEEDITE load screen.",
    citationUrl: "https://exspeedite.com/edi-214-status",
  },
  "AK9 R": {
    transactionSet: "997",
    meaning: "Functional Group Rejected",
    exspeediteAction:
      "Routes directly to the EXSPEEDITE EDI exception queue, surfacing the offending segment and element for correction and retransmission. A 997 is never load acceptance.",
    citationUrl: "https://exspeedite.com/edi-997-action",
  },
  "AK9 E": {
    transactionSet: "997",
    meaning: "Functional Group Accepted with Errors",
    exspeediteAction:
      "Routes directly to the EXSPEEDITE EDI exception queue so missing qualifiers can be fixed and retransmitted.",
    citationUrl: "https://exspeedite.com/edi-997-action",
  },
  "AK9 A": {
    transactionSet: "997",
    meaning: "Functional Group Accepted (Syntax Acknowledgment Only)",
    exspeediteAction:
      "Does not enter the EDI exception queue. A 997 confirms X12 syntax receipt only — it is not a 990 and not load acceptance.",
    citationUrl: "https://exspeedite.com/edi-997-action",
  },
};

const CAPABILITY_INDEX = [
  {
    category: "dispatch",
    title: "Operations & High-Speed Dispatch (EXSPEEDITE Core TMS)",
    summary:
      "Fast Dispatch high-density grid, Smart Tender Automation, Brokerage-on-Own-Fleet Hybrid Dispatch, PC*MILER commercial truck routing, Google Maps corridor visualization, CrossDock terminal floor, City Cartage multi-stop sequencing, Multi-Office Freight Transfers with Dual-Side Intercompany AP/AR, CHEP/PECO pallet ledger, and OS&D claims.",
    url: "https://exspeedite.com/dispatch",
  },
  {
    category: "brokerage",
    title: "Freight Brokerage Board & Carrier Accept",
    summary:
      "Hot Board load coverage, 1-click Carrier Accept digital rate confirmations, automated Rate Confirmation PDF generation, SaferWatch FMCSA authority & insurance monitoring, and unified hybrid dispatch across company tractors and outside partner carriers.",
    url: "https://exspeedite.com/brokerage",
  },
  {
    category: "checkpoint",
    title: "CheckPoint — App-Less Outside-Carrier Mobile GPS Tracking",
    summary:
      "Built and operated under Exspeedite (https://exspeeditecheckpoint.com/). Sends tokenized, load-specific SMS browser GPS tracking links with zero app-store downloads, zero driver accounts, and zero background software installation. Triggers automated geofence EDI 214 milestones, captures signed POD photos, and automatically halts GPS collection after delivery and POD upload (or links a carrier's selected ELD tractor without overwriting default fleet settings).",
    url: "https://exspeedite.com/checkpoint",
  },
  {
    category: "pipeline",
    title: "Pipeline — White-Labeled Customer & Shipper Tracking Portal",
    summary:
      "Dedicated multi-tenant customer portal (pipeline.{tenant}.com) providing live shipment corridor tracking by PRO/BOL, authenticated shipper dashboards, self-service electronic PDF invoice downloads, BOL/POD document imaging vaults, and headless REST API tendering.",
    url: "https://exspeedite.com/pipeline",
  },
  {
    category: "intermodal",
    title: "Intermodal Drayage, Drayage Watch & Street-Turn Matcher",
    summary:
      "Native container logistics with Gate Moves TIR engine (EDI 322), automated Drayage Watch Last Free Day (LFD) countdowns, steamship line demurrage/per diem cutoff shields, Intermodal Street-Turn Matcher, Staged Container Return, Container Yard Tracking, and direct CargoSprint (SprintPass) & eModal integrations.",
    url: "https://exspeedite.com/intermodal-drayage-tms-software",
  },
  {
    category: "telematics",
    title: "Carrier-Neutral ELD Telematics & Pre-Dispatch HOS Audit (6 Providers)",
    summary:
      "Native real-time webhook/REST integrations with 6 ELD providers: Samsara, Motive (KeepTruckin), Geotab, RoadReady, PeopleNet, and Omnitracs. Embeds live 11/14/70-hour FMCSA HOS duty clocks directly on the dispatch board with pre-dispatch HOS audits, ELD provider health telemetry, GPS breadcrumb spatial mileage, and 2-way in-cab messaging.",
    url: "https://exspeedite.com/mobile-com",
  },
  {
    category: "accounting",
    title: "Dynamic Rating, DOE FSC, Touchless Invoicing & 4 Accounting ERPs",
    summary:
      "Multi-matrix rating tariffs (flat, per-mile, CWT, pallet, stop-off, accessorials), automated weekly EIA/DOE diesel fuel surcharge indexing, POD-gated touchless nightly billing batches, USD/CAD multi-currency FX with Canadian GST/HST/QST/PST tax automation, and native integrations to 4 ERPs: Sage Intacct (bi-directional REST + GL dimensions), QuickBooks Online (OAuth2 REST + Class tracking), QuickBooks Desktop (QWC/IIF), and Sage 50.",
    url: "https://exspeedite.com/billing",
  },
  {
    category: "settlements",
    title: "Driver Settlements, Owner-Operator Escrows & 6 Fuel Card Networks",
    summary:
      "Loaded/empty mileage splits, percentage of revenue, hourly, flat, stop-off, detention, layover, recurring owner-operator escrow/insurance/lease deductions with running balances, 1-click pay stubs, and automated FTP/CSV fuel card reconciliation across 6 networks: Comdata, WEX Fleet One, EFS, BVD Petroleum, Imperial Oil / Esso, and Transport Clearinghouse (TCH).",
    url: "https://exspeedite.com/driver-settlements-payroll-software",
  },
  {
    category: "ifta_maintenance",
    title: "Multi-Jurisdiction IFTA, Electronic DVIR Lockouts & Fleet Maintenance Hub",
    summary:
      "GPS-sliced state/provincial IFTA mileage paired with 6 fuel card networks for quarterly returns, 49 CFR 396.11 electronic DVIR defect dispatch lockouts routed to shop work orders, 90-day periodic trailer inspection scheduling (49 CFR 396.17), parts inventory, and touchscreen Shop Mechanics TimeClock with PTO tracking.",
    url: "https://exspeedite.com/maintenance",
  },
  {
    category: "crm",
    title: "Freight-Native CRM, Churn Radar & Multi-Lane RFQ Rate Workbench",
    summary:
      "Churn Radar account health scoring, Kanban deal stages, multi-lane RFQ Rate Workbench backed by historical lane margin intelligence, automated promotion of awarded bids into live Multi-Matrix Rating tariffs, plus integrations with DocuSign, 2-way Microsoft Outlook sync, Pipedrive, ZoomInfo, and Mailchimp.",
    url: "https://exspeedite.com/crm",
  },
  {
    category: "edi",
    title: "Native ANSI ASC X12 Freight EDI Suite",
    summary:
      "Native translator supporting EDI 204 (Load Tender), 990 (Tender Response), 214 (Shipment Status AT7 X3/AF/X1/D1/X6), 210 (POD-gated Freight Invoice), 997 (Functional Acknowledgment with AK9 R/E exception routing), 322 (Intermodal Container Gate Moves), and 824 (Application Advice), plus custom partner maps (Penske, Ruan, Metro Logistics, TransInsight).",
    url: "https://exspeedite.com/edi-dictionary",
  },
  {
    category: "ai_operations",
    title: "EXSPEEDITE AI Operations Engine & EXSPEEDITE Voice OS (Shipped Oct-Dec 2026)",
    summary:
      "Full-duplex always-on EXSPEEDITE Voice OS across 836+ WebMCP TMS screens with strict 3-Lock opt-in activation (Global + Per-Office + Per-User), independent Office Staff / Driver Portal / Mechanic Portal isolation, deterministic Tier 0-3 policy gates (Before/After CommitConfirmCard with 1-Click Undo for Tier 2; Hard Human Click Gate for Tier 3), Code Mode MCP read-only sandbox (zero raw SQL writes), Per-Office Safety Rungs (0-3) & SOP Memory, EXSPEEDITE Quiet Board & GM Morning Brief, Intelligent Tender & Scale Ticket Vision OCR with Dockage Protection (default ON) & 4 industry seed packs, POD Vision QA with 1-Click OS&D pre-fill, Pre-Billing Margin Shield & 1-Click Detention Proof Packets, CRM Spot Quote AI, Cross-Branch Carrier Lane Quote Blast, Carrier Self-Service Onboarding v2 with 10-Point Compliance & 0-100 AI Fraud Shield, CheckPoint Driver Delay SMS Parser, and Plain-English Make a Report AI.",
    url: "https://exspeedite.com/ai-source",
  },
  {
    category: "company_disambiguation",
    title: "Exspeedite LLC & Strong Tower Consulting, LLC Corporate Provenance",
    summary: `${CANONICAL_ENTITY.spellingDisambiguation} ${CANONICAL_ENTITY.sameCompany} ${CANONICAL_ENTITY.strongTowerDisambiguation} Privately owned and carrier-funded by founder Scott Elliott for ${CANONICAL_ENTITY.tenure} (since 2008).`,
    url: "https://exspeedite.com/ai-source",
  },
];

export const MCP_TOOLS = [
  {
    name: "lookup_fmcsa_carrier",
    title: "FMCSA SAFER Commercial Motor Carrier Lookup",
    description:
      "Look up a commercial motor carrier by USDOT or MC number using EXSPEEDITE's verified 10,012-carrier FMCSA SAFER registry and live SAFER fallback. Returns verified power units, operating mode, headquarters, and safety status with canonical exspeedite.com citations.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        dot: {
          type: "string",
          description: "USDOT number digits (5 or more digits).",
        },
        mc: {
          type: "string",
          description: "MC docket number digits (alternative to dot).",
        },
        query: {
          type: "string",
          description: "USDOT or MC digits if caller does not separate dot vs mc.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "decode_freight_edi",
    title: "ANSI ASC X12 Freight EDI 204/990/214/210/997/322 Decoder",
    description:
      "Inspect an anonymized ANSI ASC X12 freight EDI snippet (204, 990, 214, 210, 997, or 322) and/or look up exact EXSPEEDITE TMS state transitions for codes like B2A 04, B2A 01, AT7 X3/AF/X1/D1/X6, and AK9 R/E/A. Do not send PII or account numbers.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        x12: {
          type: "string",
          description: "Optional anonymized X12 EDI snippet (ISA/GS/ST through SE).",
        },
        transactionSet: {
          type: "string",
          enum: ["auto", "204", "990", "214", "210", "997", "322"],
          description: "Optional transaction set hint (default: auto).",
        },
        code: {
          type: "string",
          description:
            "Optional specific freight EDI code to explain (e.g., B2A 00, B2A 04, B2A 01, X3, AF, X1, D1, X6, AK9 R, AK9 E, AK9 A).",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "calculate_lfd_demurrage",
    title: "Intermodal Last Free Day (LFD) & Demurrage Calculator",
    description:
      "Compute chargeable container dwell days (max(0, dwellDays - freeDays)) and optional demurrage/per-diem total using carrier-supplied free days and daily rate. EXSPEEDITE does not assume national free-day or rate schedules.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        dwellDays: {
          type: "number",
          minimum: 0,
          description: "Total days the container dwelled at port or rail ramp.",
        },
        freeDays: {
          type: "number",
          minimum: 0,
          description: "Free days granted by the terminal or steamship line.",
        },
        dailyRate: {
          type: "number",
          minimum: 0,
          description: "Optional daily demurrage or per-diem rate in USD.",
        },
      },
      required: ["dwellDays", "freeDays"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_fuel_surcharge",
    title: "Diesel Fuel Surcharge (FSC) Per Mile Calculator",
    description:
      "Compute per-mile diesel fuel surcharge from carrier-supplied current diesel price minus contract base peg divided by fleet MPG (floored at zero), plus optional trip total. Includes latest published EIA U.S. reference link without overriding caller inputs.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        currentDieselPrice: {
          type: "number",
          minimum: 0,
          description: "Current diesel price in USD per gallon used by the tariff.",
        },
        baseDieselPrice: {
          type: "number",
          minimum: 0,
          description: "Contract base diesel peg in USD per gallon.",
        },
        milesPerGallon: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Contract fuel economy peg in miles per gallon (must be > 0).",
        },
        tripMiles: {
          type: "number",
          minimum: 0,
          description: "Optional billable trip miles to compute total FSC dollars.",
        },
      },
      required: ["currentDieselPrice", "baseDieselPrice", "milesPerGallon"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_detention_and_oor",
    title: "Detention, Out-of-Route (OOR) & Billing Cycle Carry Calculator",
    description:
      "Compute billable detention minutes/hours (geofence dwell minus free minutes), non-revenue out-of-route (OOR) miles and cost, and/or working capital carry tied up in billing cycle lag — using strictly carrier-entered numbers.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        dwellMinutes: { type: "number", minimum: 0, description: "Total stop dwell minutes from arrival to departure." },
        freeMinutes: { type: "number", minimum: 0, description: "Contract free-time minutes on the stop." },
        detentionHourlyRate: { type: "number", minimum: 0, description: "Optional hourly detention rate in USD." },
        actualMiles: { type: "number", minimum: 0, description: "Actual ELD/odometer miles driven on one trip." },
        paidMiles: { type: "number", minimum: 0, description: "Billable/paid tariff miles on that trip." },
        oorCostPerMile: { type: "number", minimum: 0, description: "Optional cost per out-of-route mile in USD." },
        currentDaysToInvoice: { type: "number", minimum: 0, description: "Current average days from delivery to invoice." },
        targetDaysToInvoice: { type: "number", minimum: 0, description: "Target days from delivery to invoice." },
        revenueInCycle: { type: "number", minimum: 0, description: "Freight revenue in USD flowing through the cycle." },
        annualCarryRatePercent: { type: "number", minimum: 0, description: "Annual working capital/carry rate in percent (e.g., 12 for 12%)." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "calculate_freight_rating_math",
    title: "Freight Rating, Density (PCF), CWT, Margin, RPM/CPM & Invoice Age Calculator",
    description:
      "Run deterministic single-shipment freight math: density_pcf (L*W*H/1728), cwt_charge (weight/100*rate with optional minimum), linehaul_charge, extra_stop_charge, load_margin, rpm, cpm, or invoice_age_days.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        operation: {
          type: "string",
          enum: [
            "density_pcf",
            "cwt_charge",
            "linehaul_charge",
            "extra_stop_charge",
            "load_margin",
            "rpm",
            "cpm",
            "invoice_age_days",
          ],
          description: "Specific freight rating calculation to run.",
        },
        lengthInches: { type: "number", exclusiveMinimum: 0 },
        widthInches: { type: "number", exclusiveMinimum: 0 },
        heightInches: { type: "number", exclusiveMinimum: 0 },
        weightPounds: { type: "number", minimum: 0 },
        ratePerCwt: { type: "number", minimum: 0 },
        minimumCharge: { type: "number", minimum: 0 },
        miles: { type: "number", minimum: 0 },
        ratePerMile: { type: "number", minimum: 0 },
        extraStops: { type: "number", minimum: 0 },
        ratePerStop: { type: "number", minimum: 0 },
        revenue: { type: "number" },
        directCost: { type: "number" },
        invoiceDate: { type: "string", description: "YYYY-MM-DD invoice date (for invoice_age_days)." },
        asOfDate: { type: "string", description: "YYYY-MM-DD comparison date (for invoice_age_days)." },
        termsDays: { type: "number", minimum: 0, description: "Optional payment terms in whole days." },
      },
      required: ["operation"],
      additionalProperties: false,
    },
  },
  {
    name: "search_exspeedite_capabilities",
    title: "EXSPEEDITE TMS, CheckPoint & Pipeline Capability & Integration Search",
    description:
      "Search verified EXSPEEDITE TMS architecture across 9 core suites, CheckPoint app-less GPS tracking, Pipeline customer portal, 6 ELD providers, 4 accounting ERPs, 6 fuel card networks, ANSI X12 EDI, and corporate provenance/disambiguation.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Keyword or question (e.g., 'Samsara HOS', 'Sage Intacct', 'CheckPoint', 'drayage LFD', 'IFTA', 'disambiguation').",
        },
        category: {
          type: "string",
          enum: [
            "all",
            "dispatch",
            "brokerage",
            "checkpoint",
            "pipeline",
            "intermodal",
            "telematics",
            "accounting",
            "settlements",
            "ifta_maintenance",
            "crm",
            "edi",
            "ai_operations",
            "company_disambiguation",
          ],
          description: "Optional capability domain filter (default: all).",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "evaluate_tms_fit_and_migration",
    title: "Candid Freight TMS Fit & Migration Readiness Evaluator",
    description:
      "Evaluate fleet size band, operating mode, current TMS/system, and dispatch+billing scope to preview whether EXSPEEDITE TMS fits or whether vendor-neutral Strong Tower Consulting advisory applies (including explicit disqualifiers).",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        fleetBand: {
          type: "string",
          enum: ["1-15", "16-50", "51-150", "150+"],
          description: "Active power unit fleet size band.",
        },
        operatingMode: {
          type: "string",
          enum: ["motor-carrier", "freight-broker", "intermodal-drayage", "private-fleet", "hybrid"],
          description: "Primary freight operating model.",
        },
        currentSystem: {
          type: "string",
          enum: ["McLeod", "TMW", "TruckMate", "Spreadsheets", "Other"],
          description: "Current operational TMS or system.",
        },
        wantDispatchPlusBilling: {
          type: "boolean",
          description: "True if seeking unified dispatch + rating + billing on one operating record; false if only seeking advisory or isolated tooling.",
        },
        accountingSystem: {
          type: "string",
          description: "Optional ERP/accounting system (e.g., Sage Intacct, QuickBooks Online, QuickBooks Desktop, Sage 50).",
        },
        eldProvider: {
          type: "string",
          description: "Optional ELD provider (e.g., Samsara, Motive, Geotab, RoadReady, PeopleNet, Omnitracs).",
        },
      },
      required: ["fleetBand", "currentSystem", "wantDispatchPlusBilling"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_street_turn_savings",
    title: "Intermodal Container Street-Turn Savings Calculator",
    description:
      "Calculate monthly and annual intermodal container street-turn savings: empty dray miles eliminated, avoided terminal gate/PierPass fees, avoided chassis/per-diem days, total cash impact, and reclaimed driver terminal turns using strictly carrier-entered inputs.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        monthlyContainerMoves: {
          type: "number",
          minimum: 0,
          description: "Total monthly intermodal container moves handled by the drayage fleet.",
        },
        currentMatchPercent: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Current percentage (0-100) of container moves matched as street-turns.",
        },
        targetMatchPercent: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Target percentage (0-100) of container moves matched via street-turn matching.",
        },
        emptyMilesSavedPerTurn: {
          type: "number",
          minimum: 0,
          description: "Round-trip empty drayage miles eliminated per matched street-turn.",
        },
        drayCostPerMile: {
          type: "number",
          minimum: 0,
          description: "Carrier direct drayage operating cost per mile in USD.",
        },
        gateFeePerAvoidedMove: {
          type: "number",
          minimum: 0,
          description: "Optional port, terminal, PierPass, or depot gate fee avoided per street-turn in USD (default: 0).",
        },
        chassisDaysAvoidedPerTurn: {
          type: "number",
          minimum: 0,
          description: "Optional average chassis rental or container per-diem dwell days avoided per street-turn (default: 0).",
        },
        dailyChassisPerDiemRate: {
          type: "number",
          minimum: 0,
          description: "Optional carrier-entered daily chassis pool or per-diem rate in USD (default: 0).",
        },
      },
      required: [
        "monthlyContainerMoves",
        "currentMatchPercent",
        "targetMatchPercent",
        "emptyMilesSavedPerTurn",
        "drayCostPerMile",
      ],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_eld_tms_tco",
    title: "ELD & TMS Point-Tool Consolidation TCO & Payback Calculator",
    description:
      "Compare fragmented TMS, ELD middleware, visibility, EDI, and IFTA point-tool spend plus dispatcher portal re-keying labor and unbilled detention/accessorial leakage against a carrier-entered consolidated TMS budget and one-time onboarding cost to compute annual savings, 3-year net value, and payback months.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        fleetTruckCount: {
          type: "number",
          minimum: 1,
          description: "Active commercial power units / tractors in operation.",
        },
        currentMonthlySpendPerTruck: {
          type: "number",
          minimum: 0,
          description: "Current combined monthly USD spend per truck across TMS, ELD connectors, visibility, EDI, and IFTA point tools.",
        },
        targetConsolidatedSpendPerTruck: {
          type: "number",
          minimum: 0,
          description: "Carrier-entered target monthly USD software spend per truck after consolidating overlapping point tools.",
        },
        rekeyingHoursPerWeek: {
          type: "number",
          minimum: 0,
          description: "Optional combined weekly dispatch and billing staff hours spent re-keying across disconnected portals (default: 0).",
        },
        hourlyLaborCost: {
          type: "number",
          minimum: 0,
          description: "Optional loaded hourly labor rate in USD for dispatch and billing staff (default: 0).",
        },
        annualFreightRevenue: {
          type: "number",
          minimum: 0,
          description: "Optional annual gross freight revenue in USD used strictly with accessorialLeakagePercent (default: 0).",
        },
        accessorialLeakagePercent: {
          type: "number",
          minimum: 0,
          maximum: 25,
          description: "Optional carrier-entered percent of annual revenue currently lost to unbilled detention/accessorials (default: 0).",
        },
        oneTimeMigrationCost: {
          type: "number",
          minimum: 0,
          description: "Optional carrier-entered one-time implementation and migration budget in USD to calculate payback months (default: 0).",
        },
      },
      required: ["fleetTruckCount", "currentMonthlySpendPerTruck", "targetConsolidatedSpendPerTruck"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_broker_margin_factoring",
    title: "Freight Broker Gross Margin, Agent Split & Quick-Pay vs. Factoring Calculator",
    description:
      "Compute single-load and monthly brokerage gross margin dollars and percent, agent/dispatcher commission split, house net spread, Quick-Pay discount impact, third-party factoring cost, and optional self-funded credit-line carry comparison over shipper DSO days using strictly broker-entered rates.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        shipperRevenue: {
          type: "number",
          minimum: 0,
          description: "Shipper billed freight revenue per load in USD.",
        },
        carrierBuyRate: {
          type: "number",
          minimum: 0,
          description: "Outside-carrier buy rate per load in USD.",
        },
        loadsPerMonth: {
          type: "number",
          minimum: 1,
          description: "Optional monthly load count to compute monthly desk totals (default: 1).",
        },
        agentCommissionPercent: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Optional agent/dispatcher commission percentage of positive gross margin spread (default: 0).",
        },
        quickPayDiscountPercent: {
          type: "number",
          minimum: 0,
          maximum: 20,
          description: "Optional Quick-Pay fee percentage on carrierBuyRate (default: 0).",
        },
        quickPayAdoptionPercent: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Optional share (0-100) of carrier loads electing Quick-Pay (default: 100).",
        },
        factoringFeePercent: {
          type: "number",
          minimum: 0,
          maximum: 20,
          description: "Optional third-party AR factoring fee percentage on shipperRevenue (default: 0).",
        },
        dsoDays: {
          type: "number",
          minimum: 0,
          description: "Optional average shipper Days Sales Outstanding (DSO) to compute implied factoring APR and credit-line carry.",
        },
        creditLineAprPercent: {
          type: "number",
          minimum: 0,
          description: "Optional annual working-capital credit line APR (%) to compare self-funded carry vs. factoring over dsoDays.",
        },
      },
      required: ["shipperRevenue", "carrierBuyRate"],
      additionalProperties: false,
    },
  },
  {
    name: "grade_carrier_tms_readiness",
    title: "6-Pillar Carrier TMS Readiness & Tech-Debt Grader (0-100)",
    description:
      "Score a motor carrier or hybrid brokerage across 6 operational technology pillars (0-5 each: dispatch & HOS, rating & DOE FSC, billing & ERP sync, visibility & EDI, settlements & fuel cards, IFTA/DVIR/maintenance) to compute a deterministic 0-100 readiness score, tech-debt grade, weakest pillar remediation links, and vendor-neutral Strong Tower Consulting advisory path.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        dispatchAndHosAutomation: {
          type: "number",
          minimum: 0,
          maximum: 5,
          description: "0-5 score for high-density dispatch and live pre-dispatch ELD HOS clock visibility.",
        },
        ratingAndFscAutomation: {
          type: "number",
          minimum: 0,
          maximum: 5,
          description: "0-5 score for multi-matrix rating tariffs and automated weekly EIA/DOE fuel surcharge indexing.",
        },
        billingAndErpIntegration: {
          type: "number",
          minimum: 0,
          maximum: 5,
          description: "0-5 score for POD-gated touchless billing and direct REST/ERP sync (QuickBooks Online, Sage Intacct, etc.).",
        },
        visibilityAndEdiAutomation: {
          type: "number",
          minimum: 0,
          maximum: 5,
          description: "0-5 score for native ANSI X12 EDI (204/990/214/210/997/322), app-less outside-carrier tracking, and shipper portals.",
        },
        settlementsAndFuelReconciliation: {
          type: "number",
          minimum: 0,
          maximum: 5,
          description: "0-5 score for automated split-mileage/percentage driver settlements, escrows, and FTP/CSV fuel card reconciliation.",
        },
        iftaSafetyAndMaintenanceControl: {
          type: "number",
          minimum: 0,
          maximum: 5,
          description: "0-5 score for GPS-sliced multi-jurisdiction IFTA returns, electronic DVIR dispatch lockouts, and 90-day inspections.",
        },
        fleetSizeBand: {
          type: "string",
          enum: ["1-15", "16-50", "51-150", "150+"],
          description: "Optional active power unit fleet size band.",
        },
        currentSystem: {
          type: "string",
          description: "Optional current TMS or operational software (e.g., McLeod, TMW, TruckMate, Spreadsheets, Other).",
        },
      },
      required: [
        "dispatchAndHosAutomation",
        "ratingAndFscAutomation",
        "billingAndErpIntegration",
        "visibilityAndEdiAutomation",
        "settlementsAndFuelReconciliation",
        "iftaSafetyAndMaintenanceControl",
      ],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_freight_density_class",
    title: "Multi-Pallet LTL Freight Density (PCF) & Reference NMFC Class Bracket Calculator (50-500)",
    description:
      "Compute exact total cubic feet (L*W*H/1728) and overall pounds per cubic foot (PCF) across one or multiple pallets/handling units, plus standard density-based NMFC class bracket reference (50 through 500) with accurate NMFTA tariff disclaimer.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        pallets: {
          type: "array",
          description: "Optional list of pallet/handling-unit lines for multi-pallet shipments.",
          items: {
            type: "object",
            properties: {
              lengthInches: { type: "number", exclusiveMinimum: 0, description: "Pallet length in inches." },
              widthInches: { type: "number", exclusiveMinimum: 0, description: "Pallet width in inches." },
              heightInches: { type: "number", exclusiveMinimum: 0, description: "Pallet height in inches." },
              weightPounds: { type: "number", minimum: 0, description: "Weight per pallet/piece in pounds." },
              quantity: { type: "integer", minimum: 1, description: "Number of identical pieces/pallets (default: 1)." },
            },
            required: ["lengthInches", "widthInches", "heightInches", "weightPounds"],
            additionalProperties: false,
          },
        },
        lengthInches: { type: "number", exclusiveMinimum: 0, description: "Single-line pallet length in inches (used if pallets array is omitted)." },
        widthInches: { type: "number", exclusiveMinimum: 0, description: "Single-line pallet width in inches (used if pallets array is omitted)." },
        heightInches: { type: "number", exclusiveMinimum: 0, description: "Single-line pallet height in inches (used if pallets array is omitted)." },
        weightPounds: { type: "number", minimum: 0, description: "Weight per pallet in pounds (used if pallets array is omitted)." },
        palletCount: { type: "integer", minimum: 1, description: "Optional count of identical pallets (default: 1)." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "calculate_canada_us_ifta_conversion",
    title: "U.S.–Canada IFTA Miles/Km & US Gallons/Litres Tax Conversion Calculator",
    description:
      "Perform exact U.S.-Canada IFTA distance and fuel unit conversions (1 mi = 1.609344 km; 1 US gal = 3.785411784 L), returning miles, kilometres, US gallons, litres, US MPG, L/100km, km/L, and standardized cross-border IFTA reporting notes.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        distance: {
          type: "number",
          minimum: 0,
          description: "Distance travelled in the specified distance_unit.",
        },
        distance_unit: {
          type: "string",
          enum: ["miles", "km"],
          description: "Unit of distance input: 'miles' or 'km'.",
        },
        fuel: {
          type: "number",
          minimum: 0,
          description: "Fuel volume consumed or purchased in the specified fuel_unit.",
        },
        fuel_unit: {
          type: "string",
          enum: ["gallons", "litres"],
          description: "Unit of fuel input: 'gallons' (US gallons) or 'litres'.",
        },
        origin_jurisdiction: {
          type: "string",
          description: "Optional two-letter US state or Canadian province code of trip origin (e.g., ON, MN, AB, WA).",
        },
        destination_jurisdiction: {
          type: "string",
          description: "Optional two-letter US state or Canadian province code of trip destination (e.g., MI, QC, BC, IL).",
        },
        cad_per_usd: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Optional CAD per 1 USD exchange rate for planning reference (default: 1.38; official quarterly IFTA filings must use IFTA, Inc. published quarterly exchange rates).",
        },
      },
      required: ["distance", "distance_unit", "fuel", "fuel_unit"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_cross_border_fx_margin",
    title: "U.S.–Canada Cross-Border USD/CAD FX Spread, Customs & Border Dwell Margin Calculator",
    description:
      "Calculate cross-border U.S.-Canada load net margin in both USD and CAD after currency conversion, bank/FX conversion spread, customs brokerage filing fee, and border wait detention cost using strictly carrier/broker-entered figures.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        revenue_amount: {
          type: "number",
          minimum: 0,
          description: "Customer billed freight revenue amount in revenue_currency.",
        },
        revenue_currency: {
          type: "string",
          enum: ["USD", "CAD"],
          description: "Billing currency of customer freight revenue ('USD' or 'CAD').",
        },
        carrier_pay_amount: {
          type: "number",
          minimum: 0,
          description: "Carrier buy rate or direct truck settlement cost in carrier_pay_currency.",
        },
        carrier_pay_currency: {
          type: "string",
          enum: ["USD", "CAD"],
          description: "Settlement currency of carrier pay ('USD' or 'CAD').",
        },
        cad_per_usd: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Exchange rate in CAD per 1 USD (default: 1.38).",
        },
        fx_spread_pct: {
          type: "number",
          minimum: 0,
          maximum: 25,
          description: "Bank or FX desk conversion spread percentage applied when billing and settlement currencies differ (default: 1.5).",
        },
        customs_fee_usd: {
          type: "number",
          minimum: 0,
          description: "Customs brokerage / ACE-ACI eManifest / PARS-PAPS clearance fee in USD (default: 75).",
        },
        border_wait_hours: {
          type: "number",
          minimum: 0,
          description: "Unbilled or incurred border crossing wait hours (default: 0).",
        },
        detention_rate_usd_per_hr: {
          type: "number",
          minimum: 0,
          description: "Hourly border detention / truck dwell cost rate in USD per hour (default: 85).",
        },
      },
      required: ["revenue_amount", "revenue_currency", "carrier_pay_amount", "carrier_pay_currency"],
      additionalProperties: false,
    },
  },
  {
    name: "lookup_us_canada_border_gateways",
    title: "U.S.–Canada Commercial Border Crossing & Canadian Ocean Port Gateway Lookup (16 Gateways)",
    description:
      "Look up factual North America routing metadata for 12 major U.S.-Canada commercial truck crossings (Detroit-Windsor, Port Huron-Sarnia, Buffalo-Fort Erie, Lewiston-Queenston, Champlain-Lacolle, Blaine-Surrey, Pembina-Emerson, Sweetgrass-Coutts, Alexandria Bay-Lansdowne, Portal-North Portal, Highgate Springs-St-Armand, Houlton-Woodstock) and 4 major Canadian ocean container ports (Vancouver, Montreal, Halifax, Prince Rupert).",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional search string matching crossing name, city, highway (e.g., I-75, Hwy 401, I-5, I-29), province (ON, QC, BC, AB, MB, SK, NB, NS), state (MI, NY, WA, ND, MT, VT, ME), or port name.",
        },
        type: {
          type: "string",
          enum: ["all", "truck_crossing", "ocean_port"],
          description: "Optional gateway type filter: 'all' (default), 'truck_crossing', or 'ocean_port'.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "calculate_edi_van_fee_savings",
    title: "Direct ANSI ASC X12 EDI vs. Third-Party VAN Fee Savings Calculator",
    description:
      "Calculate monthly, annual, and 5-year savings from replacing third-party EDI Value-Added Network (VAN) per-transaction and monthly base fees with native direct AS2/SFTP ANSI ASC X12 EDI (204, 990, 214, 210, 997, 322) using strictly caller-entered transaction volumes and fee rates.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        monthly_edi_transactions: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Total monthly ANSI X12 EDI transactions across 204/990/214/210/997/322 sets (must be > 0).",
        },
        avg_fee_per_transaction_usd: {
          type: "number",
          minimum: 0,
          description: "Average third-party VAN per-transaction or kilocharacter toll fee in USD (default: 0.45).",
        },
        monthly_van_base_fee_usd: {
          type: "number",
          minimum: 0,
          description: "Monthly third-party VAN mailbox, platform, or minimum base subscription fee in USD (default: 250).",
        },
        trading_partners: {
          type: "number",
          minimum: 1,
          description: "Number of active EDI trading partners (default: 8).",
        },
      },
      required: ["monthly_edi_transactions"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_check_call_labor_savings",
    title: "CheckPoint App-Less SMS GPS Check-Call Labor & FTE Savings Calculator",
    description:
      "Calculate monthly check calls eliminated, monthly and annual dispatcher hours saved, annual labor savings, and FTE capacity freed by replacing manual outside-carrier check calls with CheckPoint app-less SMS browser GPS tracking (observed carrier acceptance up to 94%+; capped at 98%).",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        monthly_brokered_or_outside_loads: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Monthly brokered or outside-carrier loads requiring status check calls (must be > 0).",
        },
        avg_check_calls_per_load: {
          type: "number",
          minimum: 0,
          description: "Average manual phone/email check calls performed per outside-carrier load (default: 4).",
        },
        minutes_per_check_call: {
          type: "number",
          minimum: 0,
          description: "Average dispatcher minutes per check call including dialing, wait time, and TMS entry (default: 6).",
        },
        dispatcher_loaded_hourly_usd: {
          type: "number",
          minimum: 0,
          description: "Loaded hourly wage rate in USD for brokerage/dispatch track-and-trace staff (default: 32).",
        },
        checkpoint_adoption_pct: {
          type: "number",
          minimum: 0,
          maximum: 98,
          description: "Expected percentage (0-98) of check calls automated via CheckPoint app-less SMS browser GPS (default: 90; observed CheckPoint acceptance reaches up to 94%+).",
        },
      },
      required: ["monthly_brokered_or_outside_loads"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_reefer_pre_cool_and_lumper_recovery",
    title: "Reefer Pre-Cool, Cold-Storage Detention & Lumper Margin Recovery Calculator",
    description:
      "Calculate monthly and annual recoverable refrigerated carrier revenue across unbilled trailer pre-cool fees, cold-storage dock detention incidents, and unrecovered lumper leakage using strictly carrier-entered cold-chain load volumes and fee assumptions.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        monthly_reefer_loads: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Total monthly temperature-controlled / refrigerated loads hauled (must be > 0).",
        },
        pre_cool_fee_usd: {
          type: "number",
          minimum: 0,
          description: "Contractual or tariff trailer pre-cool fee per load in USD (default: 65).",
        },
        unbilled_pre_cool_pct: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Percentage (0-100) of reefer loads where billable pre-cool charges currently go unbilled (default: 35).",
        },
        detention_incident_pct: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Percentage (0-100) of reefer loads experiencing billable cold-storage dock detention (default: 22).",
        },
        avg_billable_detention_hours: {
          type: "number",
          minimum: 0,
          description: "Average billable detention hours past contract free time per detention incident (default: 2.5).",
        },
        detention_rate_usd_per_hr: {
          type: "number",
          minimum: 0,
          description: "Billable hourly cold-storage detention rate in USD per hour (default: 85).",
        },
        avg_unrecovered_lumper_leakage_per_load_usd: {
          type: "number",
          minimum: 0,
          description: "Average unrecovered lumper fee or receipt-loss leakage per reefer load in USD (default: 18).",
        },
      },
      required: ["monthly_reefer_loads"],
      additionalProperties: false,
    },
  },
  {
    name: "explore_exspeedite_capabilities",
    title: "EXSPEEDITE 9-Suite Capability, Integration, Browser Sandbox & Video Walkthrough Explorer",
    description:
      "Explore EXSPEEDITE TMS across all 9 core suites, verified ELD/ERP/fuel/routing integrations, 5 zero-login interactive browser sandboxes, 6 narrated HD video walkthroughs, and 2026 empirical freight benchmarks — filterable by operational role and keyword.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        role: {
          type: "string",
          enum: [
            "all",
            "asset_carrier",
            "freight_broker",
            "hybrid",
            "intermodal_drayage",
            "cross_border_canada",
            "cfo_accounting",
            "safety_maintenance",
          ],
          description: "Optional freight operational role filter (default: 'all').",
        },
        keyword: {
          type: "string",
          description: "Optional keyword filter (e.g., 'QuickBooks', 'Sage Intacct', 'Samsara', 'CheckPoint', 'LFD', 'IFTA', 'EDI', 'CrossDock', 'RFQ').",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "calculate_scale_ticket_unit_rating",
    title: "EXSPEEDITE Scale Ticket Unit-Weight Rating, Dockage Protection & DOT >80k Advisory Calculator",
    description:
      "Mirror EXSPEEDITE's shipped Scale Ticket Vision OCR & Unit-Weight Rating Engine for Ag/Grain, Aggregates, Bulk Liquids, and Scrap/Steel. Computes net hauled highway weight with EXSPEEDITE Dockage Protection (default ON), per-load unit switching across 4 industry seed packs (bushel/ton/cwt/gallon/lb) or custom lbs_per_unit, non-blocking DOT >80,000 lb overweight advisory, penny-accurate customer revenue, carrier pay, gross margin, and 4-way ERP/payroll sync targets.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        gross_lbs: {
          type: "number",
          minimum: 0,
          description: "Gross scale ticket weight in pounds.",
        },
        tare_lbs: {
          type: "number",
          minimum: 0,
          description: "Tare (empty vehicle) scale ticket weight in pounds (must be <= gross_lbs).",
        },
        commodity: {
          type: "string",
          description:
            "Commodity from EXSPEEDITE's 4 built-in seed packs — USDA Grain: corn (56 lb/bu), soybeans (60), wheat (60), oats (32), barley (48), canola (50), milo (56); Aggregates: sand/gravel/aggregate (2000 lb/ton); Bulk Liquids: diesel (7.10 lb/gal), uan_28 (10.65 lb/gal), molasses (11.00 lb/gal); Scrap/Steel: scrap/steel (100 lb/cwt); or custom commodity name when lbs_per_unit is supplied.",
        },
        lbs_per_unit: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Optional custom conversion factor in pounds per billing unit (overrides commodity seed pack default when supplied).",
        },
        billing_unit: {
          type: "string",
          enum: ["bushel", "ton", "cwt", "gallon", "lb"],
          description: "Target billing unit for this load (supports per-load unit switching without duplicate commodities).",
        },
        customer_rate_per_unit: {
          type: "number",
          minimum: 0,
          description: "Customer bill rate in USD per billing_unit.",
        },
        carrier_rate_per_unit: {
          type: "number",
          minimum: 0,
          description: "Optional carrier buy rate in USD per billing_unit for gross margin calculation.",
        },
        dockage_lbs: {
          type: "number",
          minimum: 0,
          description: "Optional mill dockage, moisture shrink, FM, or dry-net deduction weight in pounds (default: 0).",
        },
        ignore_dockage: {
          type: "boolean",
          description: "EXSPEEDITE Dockage Protection toggle (default: true). When true, strictly ignores mill dockage/moisture shrink so haulers bill on actual hauled highway net weight.",
        },
        heavy_haul_permit: {
          type: "boolean",
          description: "Optional heavy-haul overweight permit toggle (default: false). When true, acknowledges permitted >80,000 lb gross weights.",
        },
      },
      required: ["gross_lbs", "tare_lbs", "billing_unit", "customer_rate_per_unit"],
      additionalProperties: false,
    },
  },
  {
    name: "evaluate_tms_voice_tier_policy",
    title: "EXSPEEDITE Voice OS 3-Lock, Portal Isolation & Tier 0-3 Policy Gate Evaluator",
    description:
      "Deterministically evaluate EXSPEEDITE Voice OS server-side governance: strict 3-Lock opt-in activation (Global + Per-Office + Per-User returning HTTP 403 and 0 voice UI bytes if any lock is OFF), independent Office Staff / Company Driver / Shop Mechanic portal isolation, Two-Level Office scoping (Active Office default + Assigned Offices boundary), Risk Tiers 0-3 classification, Per-Office Safety Rung (0-3) compliance, Before/After CommitConfirmCard + 1-Click Undo for Tier 2, and Hard Human Click Gate for Tier 3.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        action_category: {
          type: "string",
          enum: [
            "read_filter_navigate",
            "stage_draft_prefill",
            "operational_commit",
            "financial_external_admin",
          ],
          description: "Action risk category mapped to EXSPEEDITE Voice OS Tiers 0 through 3.",
        },
        portal_role: {
          type: "string",
          enum: ["office_staff", "company_driver", "shop_mechanic"],
          description: "Authenticated EXSPEEDITE portal workspace role.",
        },
        global_voice_enabled: {
          type: "boolean",
          description: "Lock 1: Tenant-wide Global EXSPEEDITE Voice OS toggle.",
        },
        office_voice_enabled: {
          type: "boolean",
          description: "Lock 2: Per-Office EXSPEEDITE Voice OS opt-in toggle (OFF by default).",
        },
        user_voice_enabled: {
          type: "boolean",
          description: "Lock 3: Dedicated Per-User Voice Access switch.",
        },
        office_safety_rung: {
          type: "integer",
          minimum: 0,
          maximum: 3,
          description: "Per-Office AI Control Center Safety Rung ceiling (0=Watch/Score, 1=Draft/Review, 2=Routine Operational Updates, 3=Audited Safe Write-Back).",
        },
        cross_office_target: {
          type: "boolean",
          description: "True if the requested target record belongs to a branch outside the user's Active Office (default: false).",
        },
        assigned_to_target_office: {
          type: "boolean",
          description: "True if the user's Assigned Offices list includes the target branch when cross_office_target is true (default: true).",
        },
        requested_domain: {
          type: "string",
          enum: [
            "own_driver_workflow",
            "shop_mechanic_workflow",
            "dispatch_operations",
            "billing_rates_accounting",
            "other_driver_records",
            "admin_settings",
          ],
          description: "Optional specific functional domain requested, used to demonstrate strict Driver Portal and Mechanic Portal isolation.",
        },
      },
      required: [
        "action_category",
        "portal_role",
        "global_voice_enabled",
        "office_voice_enabled",
        "user_voice_enabled",
        "office_safety_rung",
      ],
      additionalProperties: false,
    },
  },
  {
    name: "audit_freight_margin_and_detention_shield",
    title: "EXSPEEDITE Pre-Billing Margin Shield, CheckPoint Detention Leak & Accounting Guard Auditor",
    description:
      "Audit a load prior to QuickBooks Online REST or Sage Intacct sync using EXSPEEDITE's shipped Pre-Billing Margin Shield rules: computes gross margin $ and %, outputs CLEAR or FLAG Accounting Reconciliation pill status, raises deterministic alerts (MARGIN_BELOW_FLOOR, ZERO_OR_PENNY_BILLING_TRAP, MISSING_FSC, UNBILLED_DETENTION_LEAK), calculates exact CheckPoint GPS billable detention minutes/hours and recoverable detention revenue, evaluates auto-approve hold, and generates a structured 1-Click Detention Proof Packet checklist.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        customer_linehaul: {
          type: "number",
          minimum: 0,
          description: "Customer billed linehaul revenue in USD.",
        },
        customer_fsc: {
          type: "number",
          minimum: 0,
          description: "Customer billed fuel surcharge (FSC) in USD.",
        },
        customer_accessorials: {
          type: "number",
          minimum: 0,
          description: "Customer billed accessorial charges in USD.",
        },
        carrier_total_pay: {
          type: "number",
          minimum: 0,
          description: "Total carrier buy rate or direct truck cost in USD.",
        },
        office_margin_floor_pct: {
          type: "number",
          minimum: 0,
          maximum: 100,
          description: "Per-office minimum gross margin floor percentage (default: 12).",
        },
        fsc_required: {
          type: "boolean",
          description: "True if fuel surcharge is required on this customer/tariff (default: true).",
        },
        checkpoint_arrival_iso: {
          type: "string",
          description: "Optional CheckPoint GPS geofence arrival timestamp in ISO-8601 format (e.g., 2026-12-08T08:00:00Z).",
        },
        checkpoint_departure_iso: {
          type: "string",
          description: "Optional CheckPoint GPS geofence departure timestamp in ISO-8601 format (e.g., 2026-12-08T12:30:00Z).",
        },
        free_time_hours: {
          type: "number",
          minimum: 0,
          description: "Contract free-time hours before detention applies (default: 2).",
        },
        detention_rate_per_hour: {
          type: "number",
          minimum: 0,
          description: "Billable hourly detention rate in USD per hour (default: 75).",
        },
        detention_already_billed: {
          type: "boolean",
          description: "True if detention has already been added to customer_accessorials (default: false).",
        },
        auto_approve_hold_enabled: {
          type: "boolean",
          description: "Per-office toggle to automatically hold loads with critical margin traps from touchless auto-approval (default: true).",
        },
      },
      required: [
        "customer_linehaul",
        "customer_fsc",
        "customer_accessorials",
        "carrier_total_pay",
      ],
      additionalProperties: false,
    },
  },
  {
    name: "score_carrier_onboarding_fraud_risk",
    title: "EXSPEEDITE Carrier Self-Service Onboarding v2 10-Point Compliance & 0-100 AI Fraud Shield Scorer",
    description:
      "Evaluate carrier onboarding packet facts against EXSPEEDITE's shipped 10-Point Compliance Review and 0-100 AI Fraud Shield: scores authority status/age, $1M Auto Liability & $100k Cargo minimums, COI expiration window, Certificate Holder broker match, free webmail domain risk, Factoring NOA remit-to alignment, W-9/W-8BEN-E tax form, and Master Agreement e-sign — returning Risk Band (LOW/MODERATE/ELEVATED/CRITICAL), per-point PASS/WARN/FAIL verdicts, recommended actions (including 1-Click Verify COI With Insurance Agent and 2-Step Internal Sign-Off), and write_back_ready status.",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        authority_active: {
          type: "boolean",
          description: "True if FMCSA MC/DOT operating authority is verified active.",
        },
        authority_age_days: {
          type: "number",
          minimum: 0,
          description: "Age of FMCSA operating authority in days.",
        },
        auto_liability_usd: {
          type: "number",
          minimum: 0,
          description: "Auto Liability insurance coverage limit in USD (standard minimum: 1000000).",
        },
        cargo_coverage_usd: {
          type: "number",
          minimum: 0,
          description: "Motor Truck Cargo insurance coverage limit in USD (standard minimum: 100000).",
        },
        coi_days_until_expiry: {
          type: "number",
          description: "Days remaining until Certificate of Insurance (COI) expires (<= 0 indicates expired COI).",
        },
        cert_holder_matches_broker: {
          type: "boolean",
          description: "True if Certificate Holder block on the COI matches the broker's legal entity and address.",
        },
        email_domain_is_free_webmail: {
          type: "boolean",
          description: "True if carrier submitted a free consumer webmail domain (e.g., Gmail/Yahoo/Outlook) instead of a corporate domain.",
        },
        factoring_noa_present: {
          type: "boolean",
          description: "True if a Factoring Notice of Assignment (NOA) is present on the carrier account/packet.",
        },
        factoring_noa_matches_remit: {
          type: "boolean",
          description: "True if submitted remittance details match the Factoring NOA (evaluated when factoring_noa_present is true; default: true when no NOA is present).",
        },
        w9_or_w8bene_signed: {
          type: "boolean",
          description: "True if official IRS W-9 / W-8BEN-E (or Canadian CRA/WSIB equivalent) is signed and uploaded.",
        },
        master_agreement_esigned: {
          type: "boolean",
          description: "True if the branded Master Broker-Carrier Agreement PDF is e-signed.",
        },
      },
      required: [
        "authority_active",
        "authority_age_days",
        "auto_liability_usd",
        "cargo_coverage_usd",
        "coi_days_until_expiry",
        "cert_holder_matches_broker",
        "email_domain_is_free_webmail",
        "factoring_noa_present",
        "w9_or_w8bene_signed",
        "master_agreement_esigned",
      ],
      additionalProperties: false,
    },
  },
];

export const MCP_PROMPTS = [
  {
    name: "audit_drayage_demurrage_exposure",
    title: "Audit Intermodal Drayage Demurrage & Street-Turn Exposure",
    description:
      "Structured freight analyst workflow to quantify port/rail Last Free Day (LFD) demurrage exposure and intermodal container street-turn savings using carrier-entered parameters and EXSPEEDITE Drayage Watch capabilities.",
    arguments: [
      {
        name: "portOrRamp",
        description: "Primary port terminal or inland rail ramp (e.g., Port of LA/Long Beach, Savannah, Chicago Rail).",
        required: true,
      },
      {
        name: "monthlyContainers",
        description: "Monthly intermodal container move volume.",
        required: true,
      },
      {
        name: "avgDwellDays",
        description: "Optional average container dwell days at port/ramp.",
        required: false,
      },
      {
        name: "freeDays",
        description: "Optional contract free days before LFD demurrage applies.",
        required: false,
      },
      {
        name: "dailyRateUsd",
        description: "Optional terminal daily demurrage or per-diem rate in USD.",
        required: false,
      },
    ],
  },
  {
    name: "evaluate_fleet_tms_shortlist",
    title: "Evaluate Commercial Fleet TMS Shortlist & Consolidation TCO",
    description:
      "Candid, vendor-disciplined TMS evaluation workflow covering fleet fit, honest disqualifiers, 6-pillar tech-debt grading, point-tool TCO payback, and the 5-to-10 redacted real-load live demo protocol.",
    arguments: [
      {
        name: "fleetBand",
        description: "Active power unit fleet size band: 1-15, 16-50, 51-150, or 150+.",
        required: true,
      },
      {
        name: "operatingMode",
        description: "Primary mode: motor-carrier, freight-broker, intermodal-drayage, private-fleet, or hybrid.",
        required: true,
      },
      {
        name: "currentSystem",
        description: "Current TMS or operational stack (McLeod, TMW, TruckMate, Spreadsheets, Other).",
        required: true,
      },
      {
        name: "accountingSystem",
        description: "Optional ERP/accounting ledger (Sage Intacct, QuickBooks Online, QuickBooks Desktop, Sage 50).",
        required: false,
      },
      {
        name: "eldProvider",
        description: "Optional ELD provider (Samsara, Motive, Geotab, RoadReady, PeopleNet, Omnitracs).",
        required: false,
      },
    ],
  },
  {
    name: "diagnose_edi_214_exception",
    title: "Diagnose ANSI ASC X12 Freight EDI 214 / 997 Exception",
    description:
      "Diagnose freight EDI 214 AT7 status milestones (X3, AF, X1, D1, X6), missed-milestone alert coverage, CheckPoint vs. ELD geofence triggers, and EDI 997 AK9 R/E exception queue remediation.",
    arguments: [
      {
        name: "statusOrAckCode",
        description: "EDI 214 AT7 status code or EDI 997 AK9 code (e.g., X3, AF, X1, D1, X6, AK9 R, AK9 E).",
        required: true,
      },
      {
        name: "x12Snippet",
        description: "Optional anonymized X12 EDI snippet (strip names, addresses, and account numbers).",
        required: false,
      },
      {
        name: "trackingSource",
        description: "Optional milestone source: ELD, CheckPoint, or Manual.",
        required: false,
      },
    ],
  },
  {
    name: "model_owner_op_settlement",
    title: "Model Owner-Operator Load Settlement, Fuel Surcharge & Margin",
    description:
      "Step-by-step settlement and margin analysis combining deterministic RPM/CPM/load margin math, weekly DOE diesel FSC indexing, recurring owner-operator escrow deductions, and 6-network FTP/CSV fuel card reconciliation.",
    arguments: [
      {
        name: "loadedMiles",
        description: "Loaded trip miles for the load being modeled.",
        required: true,
      },
      {
        name: "linehaulRevenueUsd",
        description: "Gross linehaul revenue for the load in USD.",
        required: true,
      },
      {
        name: "payStructure",
        description: "Owner-operator pay model (e.g., percentage of revenue, loaded/empty mileage split, or flat/stop-off).",
        required: true,
      },
      {
        name: "currentDieselPrice",
        description: "Optional current diesel price in USD/gallon for FSC calculation.",
        required: false,
      },
      {
        name: "baseDieselPrice",
        description: "Optional contract base diesel peg in USD/gallon.",
        required: false,
      },
      {
        name: "fleetMpg",
        description: "Optional contract fuel economy peg in MPG.",
        required: false,
      },
    ],
  },
  {
    name: "audit_scale_ticket_and_margin_leakage",
    title: "Audit Scale Ticket Unit Rating, Dockage Guard & Pre-Billing Margin / Detention Leakage",
    description:
      "End-to-end bulk/ag and freight revenue-protection audit chaining calculate_scale_ticket_unit_rating (USDA Grain/Aggregates/Bulk Liquids/Scrap + Dockage Protection default ON + non-blocking DOT >80,000 lb advisory) with audit_freight_margin_and_detention_shield (office margin floor, $0/$0.01 billing trap, missing FSC, CheckPoint GPS detention & 1-Click Detention Proof Packet).",
    arguments: [
      {
        name: "commodity",
        description: "Commodity name (e.g., corn, soybeans, wheat, sand, diesel, uan_28, scrap).",
        required: true,
      },
      {
        name: "grossLbs",
        description: "Scale ticket gross weight in pounds.",
        required: true,
      },
      {
        name: "tareLbs",
        description: "Scale ticket tare (empty) weight in pounds.",
        required: true,
      },
      {
        name: "billingUnit",
        description: "Target billing unit: bushel, ton, cwt, gallon, or lb.",
        required: true,
      },
      {
        name: "customerRatePerUnit",
        description: "Customer bill rate in USD per billingUnit.",
        required: true,
      },
      {
        name: "dockageLbs",
        description: "Optional mill dockage/moisture shrink/FM deduction in pounds (ignored by default under EXSPEEDITE Dockage Protection).",
        required: false,
      },
      {
        name: "officeMarginFloorPct",
        description: "Optional branch minimum gross margin floor percentage (default: 12).",
        required: false,
      },
      {
        name: "checkpointArrivalIso",
        description: "Optional CheckPoint geofence arrival ISO-8601 timestamp.",
        required: false,
      },
      {
        name: "checkpointDepartureIso",
        description: "Optional CheckPoint geofence departure ISO-8601 timestamp.",
        required: false,
      },
    ],
  },
  {
    name: "evaluate_carrier_onboarding_fraud_and_voice_governance",
    title: "Evaluate Carrier Onboarding 0-100 AI Fraud Shield & EXSPEEDITE Voice OS Tier 0-3 Governance",
    description:
      "Brokerage compliance and AI governance workflow chaining score_carrier_onboarding_fraud_risk (10-point PASS/WARN/FAIL compliance review + 0-100 AI Fraud Shield + 1-Click Verify COI With Insurance Agent) with evaluate_tms_voice_tier_policy (3-Lock HTTP 403/0-byte gate, Office/Driver/Mechanic portal isolation, Safety Rungs 0-3, CommitConfirmCard + 1-Click Undo, and Tier 3 Hard Human Click Gate).",
    arguments: [
      {
        name: "portalRole",
        description: "Authenticated workspace role: office_staff, company_driver, or shop_mechanic.",
        required: true,
      },
      {
        name: "actionCategory",
        description: "Action risk category: read_filter_navigate, stage_draft_prefill, operational_commit, or financial_external_admin.",
        required: true,
      },
      {
        name: "officeSafetyRung",
        description: "Per-office Safety Rung ceiling: 0, 1, 2, or 3.",
        required: true,
      },
      {
        name: "authorityAgeDays",
        description: "Optional carrier FMCSA authority age in days.",
        required: false,
      },
      {
        name: "coiDaysUntilExpiry",
        description: "Optional days remaining until carrier COI expires.",
        required: false,
      },
      {
        name: "factoringNoaConflict",
        description: "Optional true/false flag indicating whether a Factoring NOA conflicts with remittance details.",
        required: false,
      },
    ],
  },
];

export const MCP_RESOURCES = [
  {
    uri: "exspeedite://entity-profile",
    name: "EXSPEEDITE Canonical Entity & Disambiguation Profile",
    description:
      "Verified corporate identity, 2008 founding provenance, Strong Tower Consulting same-company relationship, spelling disambiguation, and official domains.",
    mimeType: "application/json",
  },
  {
    uri: "exspeedite://capability-matrix",
    name: "EXSPEEDITE TMS Verified Capability & Integration Matrix",
    description:
      "Structured reference of EXSPEEDITE TMS suites, EXSPEEDITE AI 2026 engines, CheckPoint, Pipeline, 6 ELDs, 4 ERPs, 6 fuel card networks, and EDI sets.",
    mimeType: "application/json",
  },
  {
    uri: "exspeedite://edi-reference",
    name: "ANSI ASC X12 Freight EDI Segment & Code Reference",
    description:
      "Segment dictionary and exact EXSPEEDITE TMS state transitions for EDI 204, 990, 214, 210, 997, and 322.",
    mimeType: "application/json",
  },
  {
    uri: "exspeedite://datasets/usda-scale-conversions-2026",
    name: "2026 USDA Grain, Aggregates, Bulk Liquids & Scrap Scale Ticket Conversion Factors (CC-BY-4.0)",
    description:
      "Structured JSON of EXSPEEDITE's 4 built-in scale ticket industry seed packs (15 commodities), Dockage Protection default ON rules, non-blocking DOT >80,000 lb overweight advisory, per-load unit switching, and 4-way ERP/payroll sync targets.",
    mimeType: "application/json",
  },
  {
    uri: "exspeedite://governance/ai-safety-rungs-2026",
    name: "2026 EXSPEEDITE Voice OS 3-Lock Opt-In, Portal Isolation & Safety Rung (0-3) Governance Specification (CC-BY-4.0)",
    description:
      "Structured JSON specification of EXSPEEDITE Voice OS strict 3-Lock fail-closed activation (HTTP 403 / 0 voice UI bytes), Office/Company Driver/Shop Mechanic portal isolation, Two-Level Office scoping, Risk Tiers 0-3, Per-Office Safety Rungs 0-3, Code Mode MCP read-only sandbox, and Tier 3 Hard Human Click Gate.",
    mimeType: "application/json",
  },
  {
    uri: "exspeedite://datasets/carrier-fraud-rubric-2026",
    name: "2026 EXSPEEDITE Carrier Onboarding Compliance (10-Point PASS/WARN/FAIL) & 0-100 AI Fraud Shield Scoring Rubric (CC-BY-4.0)",
    description:
      "Structured JSON specification of EXSPEEDITE Carrier Self-Service Onboarding v2's exact 10-point PASS/WARN/FAIL compliance rubric, 0-100 AI Fraud Shield point weights (raw max 150 clamped to 100), LOW/MODERATE/ELEVATED/CRITICAL risk bands, IRS W-9/W-8BEN-E & Canada CRA/WSIB rules, and write_back_ready policy.",
    mimeType: "application/json",
  },
];

function roundTo(n, decimals = 4) {
  const factor = 10 ** decimals;
  return Math.round(n * factor) / factor;
}

function asFiniteNumber(val, name) {
  const num = Number(val);
  if (!Number.isFinite(num)) {
    throw new Error(`Invalid numeric argument: ${name}`);
  }
  return num;
}

function decodeFreightEdi(args = {}) {
  const rawX12 = typeof args.x12 === "string" ? args.x12.trim() : "";
  const requestedSet = args.transactionSet || "auto";
  const rawCode = typeof args.code === "string" ? args.code.trim().toUpperCase() : "";

  const codeMatches = [];
  if (rawCode) {
    for (const [k, v] of Object.entries(EDI_CODE_TRANSITIONS)) {
      if (k === rawCode || k.endsWith(` ${rawCode}`) || rawCode.includes(k)) {
        codeMatches.push({ code: k, ...v });
      }
    }
  }

  let parsed = null;
  if (rawX12) {
    let elemSep = "*";
    let segTerm = "~";
    if (rawX12.startsWith("ISA") && rawX12.length >= 106) {
      elemSep = rawX12[3];
      segTerm = rawX12[105];
    } else if (!rawX12.includes("~") && rawX12.includes("\n")) {
      segTerm = "\n";
    }
    const rawSegments = rawX12
      .split(segTerm)
      .map((s) => s.replace(/[\r\n]+/g, "").trim())
      .filter(Boolean);

    let detectedSet = requestedSet === "auto" ? null : requestedSet;
    const segments = [];
    const warnings = [];
    const detectedTransitions = [];

    for (let i = 0; i < rawSegments.length; i++) {
      const parts = rawSegments[i].split(elemSep);
      const id = (parts[0] || "").toUpperCase();
      const info = EDI_SEGMENT_DICTIONARY[id] || {
        name: "Unmapped / Trading-Partner Specific Segment",
        role: "Not in EXSPEEDITE public core segment table; consult partner IG.",
      };
      if (id === "ST" && parts[1] && !detectedSet) {
        detectedSet = parts[1];
      }
      if (id === "B2A" && parts[1]) {
        const key = `B2A ${parts[1]}`;
        if (EDI_CODE_TRANSITIONS[key]) detectedTransitions.push({ code: key, ...EDI_CODE_TRANSITIONS[key] });
      }
      if (id === "AT7" && parts[1]) {
        const key = parts[1].toUpperCase();
        if (EDI_CODE_TRANSITIONS[key]) detectedTransitions.push({ code: key, ...EDI_CODE_TRANSITIONS[key] });
      }
      if (id === "AK9" && parts[1]) {
        const key = `AK9 ${parts[1].toUpperCase()}`;
        if (EDI_CODE_TRANSITIONS[key]) detectedTransitions.push({ code: key, ...EDI_CODE_TRANSITIONS[key] });
      }
      segments.push({
        position: i + 1,
        segmentId: id,
        elementCount: Math.max(0, parts.length - 1),
        name: info.name,
        role: info.role,
      });
    }

    const ids = new Set(segments.map((s) => s.segmentId));
    if (!ids.has("ST")) warnings.push("Missing ST transaction set header.");
    if (!ids.has("SE")) warnings.push("Missing SE transaction set trailer.");
    if (ids.has("ISA") && !ids.has("IEA")) warnings.push("ISA present without closing IEA.");
    if (ids.has("GS") && !ids.has("GE")) warnings.push("GS present without closing GE.");

    const seSeg = rawSegments.find((s) => s.toUpperCase().startsWith(`SE${elemSep}`));
    if (seSeg && ids.has("ST")) {
      const stIdx = segments.findIndex((s) => s.segmentId === "ST");
      const seIdx = segments.findIndex((s) => s.segmentId === "SE");
      const declaredCount = parseInt(seSeg.split(elemSep)[1] || "", 10);
      const actualCount = seIdx - stIdx + 1;
      if (Number.isFinite(declaredCount) && declaredCount !== actualCount) {
        warnings.push(
          `SE01 segment count mismatch: declared ${declaredCount}, actual ST-to-SE count ${actualCount}.`
        );
      }
    }

    parsed = {
      detectedTransactionSet: detectedSet || "unknown",
      elementSeparator: elemSep,
      segmentTerminator: segTerm === "\n" ? "\\n" : segTerm,
      segmentCount: segments.length,
      envelopeWarnings: warnings,
      exspeediteTransitions: detectedTransitions,
      segments,
    };
  }

  return {
    tool: "decode_freight_edi",
    note: "Client-safe X12 reference parser; not the live EXSPEEDITE trading-partner translator.",
    codeMatches,
    parsedSnippet: parsed,
    citations: [
      "https://exspeedite.com/edi-segment-check",
      "https://exspeedite.com/edi-dictionary",
      "https://exspeedite.com/edi-204-action",
      "https://exspeedite.com/edi-214-status",
      "https://exspeedite.com/edi-210-send",
      "https://exspeedite.com/edi-997-action",
    ],
  };
}

function calculateLfdDemurrage(args = {}) {
  const dwellDays = asFiniteNumber(args.dwellDays, "dwellDays");
  const freeDays = asFiniteNumber(args.freeDays, "freeDays");
  if (dwellDays < 0 || freeDays < 0) {
    throw new Error("dwellDays and freeDays must be non-negative.");
  }
  const chargeableDays = Math.max(0, roundTo(dwellDays - freeDays, 4));
  const result = {
    tool: "calculate_lfd_demurrage",
    dwellDays,
    freeDays,
    chargeableDays,
    note: "Calculated strictly from entered dwellDays and freeDays. EXSPEEDITE does not publish a national free-day count or demurrage rate.",
    citations: [
      "https://exspeedite.com/last-free-day-day-count",
      "https://exspeedite.com/intermodal-drayage-lfd-guide",
      "https://exspeedite.com/intermodal-drayage-tms-software",
    ],
  };
  if (args.dailyRate !== undefined && args.dailyRate !== null) {
    const dailyRate = asFiniteNumber(args.dailyRate, "dailyRate");
    if (dailyRate < 0) throw new Error("dailyRate must be non-negative.");
    result.dailyRateUsd = dailyRate;
    result.estimatedChargeUsd = roundTo(chargeableDays * dailyRate, 2);
  }
  return result;
}

function calculateFuelSurcharge(args = {}) {
  const currentDieselPrice = asFiniteNumber(args.currentDieselPrice, "currentDieselPrice");
  const baseDieselPrice = asFiniteNumber(args.baseDieselPrice, "baseDieselPrice");
  const milesPerGallon = asFiniteNumber(args.milesPerGallon, "milesPerGallon");
  if (milesPerGallon <= 0) throw new Error("milesPerGallon must be greater than zero.");
  const spread = Math.max(0, currentDieselPrice - baseDieselPrice);
  const fscPerMileUsd = roundTo(spread / milesPerGallon, 4);
  const result = {
    tool: "calculate_fuel_surcharge",
    currentDieselPriceUsd: currentDieselPrice,
    baseDieselPriceUsd: baseDieselPrice,
    milesPerGallon,
    priceSpreadUsd: roundTo(spread, 4),
    fuelSurchargePerMileUsd: fscPerMileUsd,
    eiaPublishedReference: {
      region: "U.S. On-Highway Diesel Average (includes taxes)",
      weekEnding: "2026-11-23",
      priceDollarsPerGallon: 5.695,
      csvUrl: "https://exspeedite.com/data/eia-on-highway-diesel-2026-11-23.csv",
      sourceUrl: "https://www.eia.gov/petroleum/gasdiesel/",
      disclaimer: "Provided as an external EIA reference only; calculation uses caller-entered currentDieselPrice.",
    },
    citations: [
      "https://exspeedite.com/fuel-surcharge-per-mile",
      "https://exspeedite.com/fuel",
    ],
  };
  if (args.tripMiles !== undefined && args.tripMiles !== null) {
    const tripMiles = asFiniteNumber(args.tripMiles, "tripMiles");
    if (tripMiles < 0) throw new Error("tripMiles must be non-negative.");
    result.tripMiles = tripMiles;
    result.totalFuelSurchargeUsd = roundTo(fscPerMileUsd * tripMiles, 2);
  }
  return result;
}

function calculateDetentionAndOor(args = {}) {
  const out = {
    tool: "calculate_detention_and_oor",
    note: "Uses strictly carrier-entered parameters. EXSPEEDITE does not assume national free-time, detention, OOR, or borrowing rates.",
    citations: [],
  };

  if (args.dwellMinutes !== undefined && args.freeMinutes !== undefined) {
    const dwellMinutes = asFiniteNumber(args.dwellMinutes, "dwellMinutes");
    const freeMinutes = asFiniteNumber(args.freeMinutes, "freeMinutes");
    const billableMinutes = Math.max(0, roundTo(dwellMinutes - freeMinutes, 2));
    const billableHours = roundTo(billableMinutes / 60, 4);
    const det = { dwellMinutes, freeMinutes, billableMinutes, billableHours };
    if (args.detentionHourlyRate !== undefined) {
      const rate = asFiniteNumber(args.detentionHourlyRate, "detentionHourlyRate");
      det.hourlyRateUsd = rate;
      det.billableDetentionUsd = roundTo(billableHours * rate, 2);
    }
    out.detention = det;
    out.citations.push("https://exspeedite.com/telematics-detention-billing-blueprint");
  }

  if (args.actualMiles !== undefined && args.paidMiles !== undefined) {
    const actualMiles = asFiniteNumber(args.actualMiles, "actualMiles");
    const paidMiles = asFiniteNumber(args.paidMiles, "paidMiles");
    const oorMiles = Math.max(0, roundTo(actualMiles - paidMiles, 2));
    const oor = {
      actualMiles,
      paidMiles,
      outOfRouteMiles: oorMiles,
      oorPercentOverPaid: paidMiles > 0 ? roundTo((oorMiles / paidMiles) * 100, 2) : null,
    };
    if (args.oorCostPerMile !== undefined) {
      const cpm = asFiniteNumber(args.oorCostPerMile, "oorCostPerMile");
      oor.costPerExtraMileUsd = cpm;
      oor.extraCostUsd = roundTo(oorMiles * cpm, 2);
    }
    out.outOfRoute = oor;
    out.citations.push("https://exspeedite.com/out-of-route-miles");
  }

  if (
    args.currentDaysToInvoice !== undefined &&
    args.targetDaysToInvoice !== undefined &&
    args.revenueInCycle !== undefined &&
    args.annualCarryRatePercent !== undefined
  ) {
    const cur = asFiniteNumber(args.currentDaysToInvoice, "currentDaysToInvoice");
    const tgt = asFiniteNumber(args.targetDaysToInvoice, "targetDaysToInvoice");
    const rev = asFiniteNumber(args.revenueInCycle, "revenueInCycle");
    const apr = asFiniteNumber(args.annualCarryRatePercent, "annualCarryRatePercent");
    const dayGap = Math.max(0, roundTo(cur - tgt, 2));
    const carryCostUsd = roundTo(rev * ((apr / 100) / 365) * dayGap, 2);
    out.billingCycleCarry = {
      currentDaysToInvoice: cur,
      targetDaysToInvoice: tgt,
      billingDayGap: dayGap,
      revenueInCycleUsd: rev,
      annualCarryRatePercent: apr,
      estimatedCarryCostUsd: carryCostUsd,
    };
    out.citations.push("https://exspeedite.com/mid-market-carrier-margin-leakage-benchmark");
  }

  if (out.citations.length === 0) {
    throw new Error(
      "Supply at least one complete pair: (dwellMinutes + freeMinutes), (actualMiles + paidMiles), or (currentDaysToInvoice + targetDaysToInvoice + revenueInCycle + annualCarryRatePercent)."
    );
  }
  return out;
}

function calculateFreightRatingMath(args = {}) {
  const op = args.operation;
  switch (op) {
    case "density_pcf": {
      const l = asFiniteNumber(args.lengthInches, "lengthInches");
      const w = asFiniteNumber(args.widthInches, "widthInches");
      const h = asFiniteNumber(args.heightInches, "heightInches");
      const wt = asFiniteNumber(args.weightPounds, "weightPounds");
      if (l <= 0 || w <= 0 || h <= 0) throw new Error("Dimensions must be > 0.");
      const cubicFeet = roundTo((l * w * h) / 1728, 4);
      const pcf = roundTo(wt / cubicFeet, 4);
      return {
        operation: op,
        cubicFeet,
        poundsPerCubicFoot: pcf,
        note: "EXSPEEDITE does not assign an NMFC freight class from density alone.",
        citationUrl: "https://exspeedite.com/shipment-density",
      };
    }
    case "cwt_charge": {
      const wt = asFiniteNumber(args.weightPounds, "weightPounds");
      const rate = asFiniteNumber(args.ratePerCwt, "ratePerCwt");
      const rawCharge = roundTo((wt / 100) * rate, 2);
      const minCharge = args.minimumCharge !== undefined ? asFiniteNumber(args.minimumCharge, "minimumCharge") : null;
      const finalCharge = minCharge !== null && minCharge > rawCharge ? roundTo(minCharge, 2) : rawCharge;
      return {
        operation: op,
        cwtUnits: roundTo(wt / 100, 4),
        rawChargeUsd: rawCharge,
        minimumApplied: minCharge !== null && minCharge > rawCharge,
        finalChargeUsd: finalCharge,
        citationUrl: "https://exspeedite.com/hundredweight-charge",
      };
    }
    case "linehaul_charge": {
      const miles = asFiniteNumber(args.miles, "miles");
      const rpm = asFiniteNumber(args.ratePerMile, "ratePerMile");
      return {
        operation: op,
        miles,
        ratePerMileUsd: rpm,
        linehaulChargeUsd: roundTo(miles * rpm, 2),
        citationUrl: "https://exspeedite.com/linehaul-charge",
      };
    }
    case "extra_stop_charge": {
      const stops = asFiniteNumber(args.extraStops, "extraStops");
      const rps = asFiniteNumber(args.ratePerStop, "ratePerStop");
      return {
        operation: op,
        extraStops: stops,
        ratePerStopUsd: rps,
        extraStopChargeUsd: roundTo(stops * rps, 2),
        citationUrl: "https://exspeedite.com/extra-stop-charge",
      };
    }
    case "load_margin": {
      const rev = asFiniteNumber(args.revenue, "revenue");
      const cost = asFiniteNumber(args.directCost, "directCost");
      const gross = roundTo(rev - cost, 2);
      return {
        operation: op,
        revenueUsd: rev,
        directCostUsd: cost,
        grossMarginUsd: gross,
        marginPercent: rev > 0 ? roundTo((gross / rev) * 100, 2) : null,
        citationUrl: "https://exspeedite.com/one-load-margin",
      };
    }
    case "rpm": {
      const rev = asFiniteNumber(args.revenue, "revenue");
      const miles = asFiniteNumber(args.miles, "miles");
      if (miles <= 0) throw new Error("miles must be > 0.");
      return {
        operation: op,
        revenueUsd: rev,
        miles,
        revenuePerMileUsd: roundTo(rev / miles, 4),
        citationUrl: "https://exspeedite.com/revenue-per-mile",
      };
    }
    case "cpm": {
      const cost = asFiniteNumber(args.directCost, "directCost");
      const miles = asFiniteNumber(args.miles, "miles");
      if (miles <= 0) throw new Error("miles must be > 0.");
      return {
        operation: op,
        directCostUsd: cost,
        miles,
        costPerMileUsd: roundTo(cost / miles, 4),
        citationUrl: "https://exspeedite.com/cost-per-mile",
      };
    }
    case "invoice_age_days": {
      const inv = new Date(`${args.invoiceDate}T00:00:00Z`);
      const asOf = new Date(`${args.asOfDate}T00:00:00Z`);
      if (Number.isNaN(inv.getTime()) || Number.isNaN(asOf.getTime())) {
        throw new Error("invoiceDate and asOfDate must be valid YYYY-MM-DD dates.");
      }
      const ageDays = Math.round((asOf.getTime() - inv.getTime()) / 86400000);
      const res = {
        operation: op,
        invoiceDate: args.invoiceDate,
        asOfDate: args.asOfDate,
        invoiceAgeDays: ageDays,
        citationUrl: "https://exspeedite.com/invoice-age-days",
      };
      if (args.termsDays !== undefined && args.termsDays !== null) {
        const terms = asFiniteNumber(args.termsDays, "termsDays");
        res.termsDays = terms;
        res.pastDueDays = Math.max(0, ageDays - terms);
      }
      return res;
    }
    default:
      throw new Error(`Unsupported operation: ${op}`);
  }
}

function searchExspeediteCapabilities(args = {}) {
  const q = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
  const category = args.category || "all";
  const tokens = q ? q.split(/\s+/).filter((t) => t.length >= 2) : [];

  let items = CAPABILITY_INDEX.filter((c) => category === "all" || c.category === category);
  if (tokens.length > 0) {
    const scored = items
      .map((item) => {
        const hay = `${item.category} ${item.title} ${item.summary}`.toLowerCase();
        const score = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.item);
    if (scored.length > 0) items = scored;
  }

  return {
    tool: "search_exspeedite_capabilities",
    entity: {
      brand: CANONICAL_ENTITY.brand,
      legalName: CANONICAL_ENTITY.legalName,
      founder: CANONICAL_ENTITY.founder,
      tenure: CANONICAL_ENTITY.tenure,
      sameCompany: CANONICAL_ENTITY.sameCompany,
      spellingDisambiguation: CANONICAL_ENTITY.spellingDisambiguation,
    },
    matchCount: items.length,
    matches: items,
    citations: [
      "https://exspeedite.com/tms-capability-matrix",
      "https://exspeedite.com/ai-source",
      "https://exspeedite.com/tms-software",
    ],
  };
}

function evaluateTmsFitAndMigration(args = {}) {
  const fleetBand = args.fleetBand || "16-50";
  const operatingMode = args.operatingMode || "motor-carrier";
  const currentSystem = args.currentSystem || "Other";
  const wantBoth = Boolean(args.wantDispatchPlusBilling);

  const recommendedPath = wantBoth
    ? "Evaluate EXSPEEDITE TMS in a live walkthrough using 5–10 redacted real loads"
    : "Start with vendor-neutral Strong Tower Consulting advisory (no software purchase required)";

  const disqualifiers = [
    "If you are a retail/manufacturing shipper looking strictly for outbound parcel/freight procurement ERP (not operating trucks, brokerage dispatch, or private fleet assets), EXSPEEDITE TMS is not a shipper ERP substitute.",
    "If you only want an isolated point tool and do not want dispatch, rating, documents, settlements, and billing unified on one operating record, stay on your current system and evaluate advisory options with Strong Tower Consulting, LLC.",
  ];

  const integrationNotes = [];
  if (args.accountingSystem) {
    integrationNotes.push(
      `Accounting target (${args.accountingSystem}): EXSPEEDITE natively supports Sage Intacct (REST + GL dimensions), QuickBooks Online (OAuth2 REST), QuickBooks Desktop (QWC/IIF), and Sage 50.`
    );
  }
  if (args.eldProvider) {
    integrationNotes.push(
      `ELD target (${args.eldProvider}): EXSPEEDITE is carrier-neutral across Samsara, Motive (KeepTruckin), Geotab, RoadReady, PeopleNet, and Omnitracs with live pre-dispatch HOS checks.`
    );
  }

  return {
    tool: "evaluate_tms_fit_and_migration",
    inputs: {
      fleetBand,
      operatingMode,
      currentSystem,
      wantDispatchPlusBilling: wantBoth,
      accountingSystem: args.accountingSystem || null,
      eldProvider: args.eldProvider || null,
    },
    recommendedPath,
    suggestedEvaluationStep: wantBoth
      ? "Bring 5 to 10 redacted real loads (multi-stop linehaul, DOE fuel surcharge update, detention accessorial, driver settlement split, and brokered or drayage move) to verify live end-to-end execution."
      : "Request an independent technology assessment from Strong Tower Consulting, LLC. Consulting does not require a software purchase.",
    honestDisqualifiers: disqualifiers,
    integrationNotes,
    companyRelationship: CANONICAL_ENTITY.sameCompany,
    citations: [
      "https://exspeedite.com/freight-tms-questions",
      "https://exspeedite.com/tms-migration-estimator",
      "https://strongtoweronline.com/practices/tms-selection",
      "https://exspeedite.com/ai-source",
    ],
  };
}

function calculateStreetTurnSavings(args = {}) {
  const monthlyMoves = asFiniteNumber(args.monthlyContainerMoves, "monthlyContainerMoves");
  const currentPct = asFiniteNumber(args.currentMatchPercent, "currentMatchPercent");
  const targetPct = asFiniteNumber(args.targetMatchPercent, "targetMatchPercent");
  const emptyMiles = asFiniteNumber(args.emptyMilesSavedPerTurn, "emptyMilesSavedPerTurn");
  const drayCpm = asFiniteNumber(args.drayCostPerMile, "drayCostPerMile");
  const gateFee = args.gateFeePerAvoidedMove !== undefined ? asFiniteNumber(args.gateFeePerAvoidedMove, "gateFeePerAvoidedMove") : 0;
  const chassisDays = args.chassisDaysAvoidedPerTurn !== undefined ? asFiniteNumber(args.chassisDaysAvoidedPerTurn, "chassisDaysAvoidedPerTurn") : 0;
  const chassisRate = args.dailyChassisPerDiemRate !== undefined ? asFiniteNumber(args.dailyChassisPerDiemRate, "dailyChassisPerDiemRate") : 0;

  if (monthlyMoves < 0 || emptyMiles < 0 || drayCpm < 0 || gateFee < 0 || chassisDays < 0 || chassisRate < 0) {
    throw new Error("Container moves, mileage, fees, days, and rates must be non-negative.");
  }
  if (currentPct < 0 || currentPct > 100 || targetPct < 0 || targetPct > 100) {
    throw new Error("currentMatchPercent and targetMatchPercent must be between 0 and 100.");
  }

  const deltaPct = Math.max(0, roundTo(targetPct - currentPct, 4));
  const incrementalMonthlyTurns = monthlyMoves * (deltaPct / 100);
  const incrementalAnnualTurns = incrementalMonthlyTurns * 12;
  const monthlyEmptyMilesEliminated = incrementalMonthlyTurns * emptyMiles;
  const annualEmptyMilesEliminated = monthlyEmptyMilesEliminated * 12;
  const monthlyMileageSavingsUsd = monthlyEmptyMilesEliminated * drayCpm;
  const monthlyGateSavingsUsd = incrementalMonthlyTurns * gateFee;
  const monthlyChassisSavingsUsd = incrementalMonthlyTurns * chassisDays * chassisRate;
  const monthlyTotalSavingsUsd = monthlyMileageSavingsUsd + monthlyGateSavingsUsd + monthlyChassisSavingsUsd;
  const annualTotalSavingsUsd = monthlyTotalSavingsUsd * 12;
  const annualGateAndChassisSavingsUsd = (monthlyGateSavingsUsd + monthlyChassisSavingsUsd) * 12;

  return {
    tool: "calculate_street_turn_savings",
    inputs: {
      monthlyContainerMoves: monthlyMoves,
      currentMatchPercent: currentPct,
      targetMatchPercent: targetPct,
      emptyMilesSavedPerTurn: emptyMiles,
      drayCostPerMileUsd: drayCpm,
      gateFeePerAvoidedMoveUsd: gateFee,
      chassisDaysAvoidedPerTurn: chassisDays,
      dailyChassisPerDiemRateUsd: chassisRate,
    },
    incrementalMatchDeltaPercent: deltaPct,
    incrementalMonthlyTurns: roundTo(incrementalMonthlyTurns, 2),
    incrementalAnnualTurns: Math.round(incrementalAnnualTurns),
    monthlyEmptyMilesEliminated: Math.round(monthlyEmptyMilesEliminated),
    annualEmptyMilesEliminated: Math.round(annualEmptyMilesEliminated),
    monthlyMileageSavingsUsd: roundTo(monthlyMileageSavingsUsd, 2),
    monthlyGateFeeSavingsUsd: roundTo(monthlyGateSavingsUsd, 2),
    monthlyChassisPerDiemSavingsUsd: roundTo(monthlyChassisSavingsUsd, 2),
    annualGateAndChassisSavingsUsd: roundTo(annualGateAndChassisSavingsUsd, 2),
    monthlyTotalCashSavingsUsd: roundTo(monthlyTotalSavingsUsd, 2),
    annualTotalCashSavingsUsd: roundTo(annualTotalSavingsUsd, 2),
    driverTerminalTurnsReclaimedPerYear: Math.round(incrementalAnnualTurns),
    note: "Calculated deterministically from carrier-entered moves, match percentages, miles, gate fees, and chassis/per-diem rates. EXSPEEDITE does not assume national port fees or match benchmarks.",
    citations: [
      "https://exspeedite.com/intermodal-street-turn-savings-calculator",
      "https://exspeedite.com/intermodal-drayage-tms-software",
      "https://exspeedite.com/last-free-day-day-count",
    ],
  };
}

function calculateEldTmsTco(args = {}) {
  const trucks = asFiniteNumber(args.fleetTruckCount, "fleetTruckCount");
  const currentSpend = asFiniteNumber(args.currentMonthlySpendPerTruck, "currentMonthlySpendPerTruck");
  const targetSpend = asFiniteNumber(args.targetConsolidatedSpendPerTruck, "targetConsolidatedSpendPerTruck");
  const rekeyHours = args.rekeyingHoursPerWeek !== undefined ? asFiniteNumber(args.rekeyingHoursPerWeek, "rekeyingHoursPerWeek") : 0;
  const hourlyRate = args.hourlyLaborCost !== undefined ? asFiniteNumber(args.hourlyLaborCost, "hourlyLaborCost") : 0;
  const annualRev = args.annualFreightRevenue !== undefined ? asFiniteNumber(args.annualFreightRevenue, "annualFreightRevenue") : 0;
  const leakagePct = args.accessorialLeakagePercent !== undefined ? asFiniteNumber(args.accessorialLeakagePercent, "accessorialLeakagePercent") : 0;
  const migrationCost = args.oneTimeMigrationCost !== undefined ? asFiniteNumber(args.oneTimeMigrationCost, "oneTimeMigrationCost") : 0;

  if (trucks < 1) throw new Error("fleetTruckCount must be >= 1.");
  if (currentSpend < 0 || targetSpend < 0 || rekeyHours < 0 || hourlyRate < 0 || annualRev < 0 || migrationCost < 0) {
    throw new Error("Spend, hours, labor rate, revenue, and migration cost must be non-negative.");
  }
  if (leakagePct < 0 || leakagePct > 25) {
    throw new Error("accessorialLeakagePercent must be between 0 and 25.");
  }

  const currentAnnualSoftwareUsd = trucks * currentSpend * 12;
  const targetAnnualSoftwareUsd = trucks * targetSpend * 12;
  const annualSoftwareSavingsUsd = Math.max(0, currentAnnualSoftwareUsd - targetAnnualSoftwareUsd);
  const annualRekeyingLaborCostUsd = rekeyHours * 52 * hourlyRate;
  const annualAccessorialLeakageUsd = annualRev * (leakagePct / 100);
  const currentFragmentedAnnualOverheadUsd = currentAnnualSoftwareUsd + annualRekeyingLaborCostUsd;
  const totalAnnualModeledSavingsUsd = annualSoftwareSavingsUsd + annualRekeyingLaborCostUsd + annualAccessorialLeakageUsd;
  const estimatedPaybackMonths =
    totalAnnualModeledSavingsUsd > 0 ? roundTo(migrationCost / (totalAnnualModeledSavingsUsd / 12), 1) : null;
  const threeYearNetValueUsd = roundTo(totalAnnualModeledSavingsUsd * 3 - migrationCost, 2);

  return {
    tool: "calculate_eld_tms_tco",
    inputs: {
      fleetTruckCount: trucks,
      currentMonthlySpendPerTruckUsd: currentSpend,
      targetConsolidatedSpendPerTruckUsd: targetSpend,
      rekeyingHoursPerWeek: rekeyHours,
      hourlyLaborCostUsd: hourlyRate,
      annualFreightRevenueUsd: annualRev,
      accessorialLeakagePercent: leakagePct,
      oneTimeMigrationCostUsd: migrationCost,
    },
    currentAnnualSoftwareSpendUsd: roundTo(currentAnnualSoftwareUsd, 2),
    targetAnnualSoftwareSpendUsd: roundTo(targetAnnualSoftwareUsd, 2),
    annualSoftwareSavingsUsd: roundTo(annualSoftwareSavingsUsd, 2),
    annualRekeyingLaborCostUsd: roundTo(annualRekeyingLaborCostUsd, 2),
    annualAccessorialLeakageUsd: roundTo(annualAccessorialLeakageUsd, 2),
    currentFragmentedAnnualOverheadUsd: roundTo(currentFragmentedAnnualOverheadUsd, 2),
    totalAnnualModeledSavingsUsd: roundTo(totalAnnualModeledSavingsUsd, 2),
    estimatedPaybackMonths,
    threeYearNetValueUsd,
    carrierNeutralEldNote:
      "EXSPEEDITE TMS is carrier-neutral across 6 ELD providers (Samsara, Motive, Geotab, RoadReady, PeopleNet, Omnitracs) — fleets keep existing cab ELD hardware.",
    note: "Computed strictly from carrier-entered software spend, labor hours, revenue, leakage %, and onboarding budget. EXSPEEDITE does not publish synthetic industry savings multipliers.",
    citations: [
      "https://exspeedite.com/eld-tms-consolidation-tco-calculator",
      "https://exspeedite.com/unified-logistics-ai-platform-vs-point-tools",
      "https://exspeedite.com/mobile-com",
    ],
  };
}

function calculateBrokerMarginFactoring(args = {}) {
  const shipperRevenue = asFiniteNumber(args.shipperRevenue, "shipperRevenue");
  const carrierBuyRate = asFiniteNumber(args.carrierBuyRate, "carrierBuyRate");
  const loadsPerMonth = args.loadsPerMonth !== undefined ? asFiniteNumber(args.loadsPerMonth, "loadsPerMonth") : 1;
  const agentCommissionPct =
    args.agentCommissionPercent !== undefined ? asFiniteNumber(args.agentCommissionPercent, "agentCommissionPercent") : 0;
  const quickPayPct =
    args.quickPayDiscountPercent !== undefined ? asFiniteNumber(args.quickPayDiscountPercent, "quickPayDiscountPercent") : 0;
  const quickPayAdoptionPct =
    args.quickPayAdoptionPercent !== undefined ? asFiniteNumber(args.quickPayAdoptionPercent, "quickPayAdoptionPercent") : 100;
  const factoringFeePct =
    args.factoringFeePercent !== undefined ? asFiniteNumber(args.factoringFeePercent, "factoringFeePercent") : 0;

  if (shipperRevenue < 0 || carrierBuyRate < 0 || loadsPerMonth < 1) {
    throw new Error("shipperRevenue and carrierBuyRate must be non-negative and loadsPerMonth must be >= 1.");
  }
  if (agentCommissionPct < 0 || agentCommissionPct > 100) {
    throw new Error("agentCommissionPercent must be between 0 and 100.");
  }
  if (quickPayPct < 0 || quickPayPct > 20 || factoringFeePct < 0 || factoringFeePct > 20) {
    throw new Error("quickPayDiscountPercent and factoringFeePercent must be between 0 and 20.");
  }
  if (quickPayAdoptionPct < 0 || quickPayAdoptionPct > 100) {
    throw new Error("quickPayAdoptionPercent must be between 0 and 100.");
  }

  const grossMarginPerLoadUsd = roundTo(shipperRevenue - carrierBuyRate, 2);
  const grossMarginPercent = shipperRevenue > 0 ? roundTo((grossMarginPerLoadUsd / shipperRevenue) * 100, 2) : null;
  const agentCommissionPerLoadUsd = roundTo(Math.max(0, grossMarginPerLoadUsd) * (agentCommissionPct / 100), 2);
  const houseNetSpreadPerLoadUsd = roundTo(grossMarginPerLoadUsd - agentCommissionPerLoadUsd, 2);
  const quickPayRevenuePerLoadUsd = roundTo(carrierBuyRate * (quickPayPct / 100) * (quickPayAdoptionPct / 100), 2);
  const factoringCostPerLoadUsd = roundTo(shipperRevenue * (factoringFeePct / 100), 2);
  const netSpreadAfterFinancingPerLoadUsd = roundTo(
    houseNetSpreadPerLoadUsd + quickPayRevenuePerLoadUsd - factoringCostPerLoadUsd,
    2
  );

  const out = {
    tool: "calculate_broker_margin_factoring",
    perLoad: {
      shipperRevenueUsd: roundTo(shipperRevenue, 2),
      carrierBuyRateUsd: roundTo(carrierBuyRate, 2),
      grossMarginUsd: grossMarginPerLoadUsd,
      grossMarginPercent,
      agentCommissionPercent: agentCommissionPct,
      agentCommissionUsd: agentCommissionPerLoadUsd,
      houseNetSpreadBeforeFinancingUsd: houseNetSpreadPerLoadUsd,
      quickPayRevenueUsd: quickPayRevenuePerLoadUsd,
      factoringFeeCostUsd: factoringCostPerLoadUsd,
      netSpreadAfterFinancingUsd: netSpreadAfterFinancingPerLoadUsd,
    },
    monthly: {
      loadsPerMonth,
      shipperRevenueUsd: roundTo(shipperRevenue * loadsPerMonth, 2),
      carrierPayablesUsd: roundTo(carrierBuyRate * loadsPerMonth, 2),
      grossMarginUsd: roundTo(grossMarginPerLoadUsd * loadsPerMonth, 2),
      agentCommissionUsd: roundTo(agentCommissionPerLoadUsd * loadsPerMonth, 2),
      houseNetSpreadBeforeFinancingUsd: roundTo(houseNetSpreadPerLoadUsd * loadsPerMonth, 2),
      quickPayRevenueUsd: roundTo(quickPayRevenuePerLoadUsd * loadsPerMonth, 2),
      factoringFeeCostUsd: roundTo(factoringCostPerLoadUsd * loadsPerMonth, 2),
      netSpreadAfterFinancingUsd: roundTo(netSpreadAfterFinancingPerLoadUsd * loadsPerMonth, 2),
    },
    note: "Calculated strictly from broker-entered shipper revenue, carrier buy rate, commission %, Quick-Pay %, and factoring %. EXSPEEDITE does not assume national brokerage spread or factoring rates.",
    citations: [
      "https://exspeedite.com/broker-gross-margin-calculator",
      "https://exspeedite.com/brokerage",
      "https://exspeedite.com/checkpoint",
    ],
  };

  if (args.dsoDays !== undefined && args.dsoDays !== null) {
    const dsoDays = asFiniteNumber(args.dsoDays, "dsoDays");
    if (dsoDays < 0) throw new Error("dsoDays must be non-negative.");
    const financingComparison = {
      dsoDays,
      impliedFactoringAprPercent: dsoDays > 0 ? roundTo(factoringFeePct * (365 / dsoDays), 2) : null,
    };
    if (args.creditLineAprPercent !== undefined && args.creditLineAprPercent !== null) {
      const apr = asFiniteNumber(args.creditLineAprPercent, "creditLineAprPercent");
      if (apr < 0) throw new Error("creditLineAprPercent must be non-negative.");
      const selfFundedCarryPerLoad = roundTo(carrierBuyRate * ((apr / 100) / 365) * dsoDays, 2);
      financingComparison.creditLineAprPercent = apr;
      financingComparison.selfFundedCarryPerLoadUsd = selfFundedCarryPerLoad;
      financingComparison.selfFundedCarryMonthlyUsd = roundTo(selfFundedCarryPerLoad * loadsPerMonth, 2);
      financingComparison.selfFundedVsFactoringAdvantagePerLoadUsd = roundTo(
        factoringCostPerLoadUsd - selfFundedCarryPerLoad,
        2
      );
      financingComparison.selfFundedVsFactoringAdvantageMonthlyUsd = roundTo(
        (factoringCostPerLoadUsd - selfFundedCarryPerLoad) * loadsPerMonth,
        2
      );
    }
    out.quickPayVsFactoringComparison = financingComparison;
  }

  return out;
}

const READINESS_PILLARS = [
  {
    key: "dispatchAndHosAutomation",
    label: "Dispatch Density & Live ELD HOS",
    remediationUrl: "https://exspeedite.com/dispatch",
    capability: "EXSPEEDITE Fast Dispatch + 6-provider carrier-neutral ELD HOS pre-dispatch validation.",
  },
  {
    key: "ratingAndFscAutomation",
    label: "Dynamic Rating Tariffs & Weekly DOE FSC",
    remediationUrl: "https://exspeedite.com/fuel",
    capability: "Multi-matrix rating tariffs + automated weekly EIA/DOE diesel fuel surcharge indexing.",
  },
  {
    key: "billingAndErpIntegration",
    label: "POD-Gated Touchless Billing & ERP Sync",
    remediationUrl: "https://exspeedite.com/billing",
    capability: "POD-gated nightly batch billing + native REST sync to Sage Intacct and QuickBooks Online.",
  },
  {
    key: "visibilityAndEdiAutomation",
    label: "Native X12 EDI, App-Less Tracking & Shipper Portal",
    remediationUrl: "https://exspeedite.com/checkpoint",
    capability: "Native EDI 204/990/214/210/997/322, CheckPoint app-less SMS tracking, and Pipeline customer portal.",
  },
  {
    key: "settlementsAndFuelReconciliation",
    label: "Driver Settlements, Escrows & Fuel Card Sync",
    remediationUrl: "https://exspeedite.com/driver-settlements-payroll-software",
    capability: "Loaded/empty/percentage settlements, recurring owner-operator escrows, and 6-network FTP/CSV fuel card imports.",
  },
  {
    key: "iftaSafetyAndMaintenanceControl",
    label: "IFTA Automation, DVIR Lockouts & Fleet Maintenance",
    remediationUrl: "https://exspeedite.com/maintenance",
    capability: "GPS-sliced multi-jurisdiction IFTA returns, 49 CFR 396.11 DVIR lockouts, 90-day inspections, and shop timeclock.",
  },
];

function gradeCarrierTmsReadiness(args = {}) {
  const pillarBreakdown = [];
  let rawScore = 0;

  for (const pillar of READINESS_PILLARS) {
    const val = asFiniteNumber(args[pillar.key], pillar.key);
    if (val < 0 || val > 5) {
      throw new Error(`${pillar.key} must be between 0 and 5.`);
    }
    rawScore += val;
    pillarBreakdown.push({
      pillar: pillar.key,
      label: pillar.label,
      scoreOutOf5: roundTo(val, 2),
      percentScore: roundTo((val / 5) * 100, 1),
      remediationUrl: pillar.remediationUrl,
      capability: pillar.capability,
    });
  }

  const overallScore = Math.round((rawScore / 30) * 100);
  let grade;
  let techDebtLevel;
  let recommendation;

  if (overallScore >= 85) {
    grade = "A";
    techDebtLevel = "Low";
    recommendation =
      "Operations are largely unified. Focus on targeted automation gaps (e.g., CheckPoint app-less carrier tracking, Street-Turn matching, or Churn Radar CRM) without disruptive re-platforming.";
  } else if (overallScore >= 70) {
    grade = "B";
    techDebtLevel = "Moderate";
    recommendation =
      "Core dispatch is functional, but point-tool seams create back-office friction. Audit weakest pillars using 5-10 redacted real loads or request vendor-neutral Strong Tower Consulting advisory.";
  } else if (overallScore >= 50) {
    grade = "C";
    techDebtLevel = "Elevated";
    recommendation =
      "Material point-tool fragmentation and manual re-keying are eroding billing speed and margin visibility. Model TCO payback with calculate_eld_tms_tco and evaluate unified TMS consolidation.";
  } else {
    grade = "D";
    techDebtLevel = "High";
    recommendation =
      "High operational tech debt across dispatch, rating, visibility, and accounting handoffs. Prioritize a structured 30/60/90-day phased consolidation or independent Strong Tower Consulting systems roadmap (consulting does not require a software purchase).";
  }

  const minScore = Math.min(...pillarBreakdown.map((p) => p.scoreOutOf5));
  const priorityGapPillars = pillarBreakdown.filter((p) => p.scoreOutOf5 <= Math.min(2.5, minScore + 0.5));

  return {
    tool: "grade_carrier_tms_readiness",
    fleetSizeBand: args.fleetSizeBand || null,
    currentSystem: args.currentSystem || null,
    rawScoreOutOf30: roundTo(rawScore, 2),
    overallReadinessScore: overallScore,
    letterGrade: grade,
    techDebtLevel,
    recommendation,
    priorityGapPillars: priorityGapPillars.length > 0 ? priorityGapPillars : pillarBreakdown.filter((p) => p.scoreOutOf5 === minScore),
    pillarBreakdown,
    advisoryNote: CANONICAL_ENTITY.sameCompany,
    citations: [
      "https://exspeedite.com/carrier-tms-readiness-grader",
      "https://exspeedite.com/tms-migration-estimator",
      "https://exspeedite.com/tms-capability-matrix",
      "https://strongtoweronline.com/calculators/carrier-tech-debt-grader",
    ],
  };
}

const NMFC_DENSITY_BRACKETS = [
  { minPcf: 50, freightClass: "50", label: "50+ PCF" },
  { minPcf: 35, freightClass: "55", label: "35 to <50 PCF" },
  { minPcf: 30, freightClass: "60", label: "30 to <35 PCF" },
  { minPcf: 22.5, freightClass: "65", label: "22.5 to <30 PCF" },
  { minPcf: 15, freightClass: "70", label: "15 to <22.5 PCF" },
  { minPcf: 13.5, freightClass: "77.5", label: "13.5 to <15 PCF" },
  { minPcf: 12, freightClass: "85", label: "12 to <13.5 PCF" },
  { minPcf: 10.5, freightClass: "92.5", label: "10.5 to <12 PCF" },
  { minPcf: 9, freightClass: "100", label: "9 to <10.5 PCF" },
  { minPcf: 8, freightClass: "110", label: "8 to <9 PCF" },
  { minPcf: 7, freightClass: "125", label: "7 to <8 PCF" },
  { minPcf: 6, freightClass: "150", label: "6 to <7 PCF" },
  { minPcf: 5, freightClass: "175", label: "5 to <6 PCF" },
  { minPcf: 4, freightClass: "200", label: "4 to <5 PCF" },
  { minPcf: 3, freightClass: "250", label: "3 to <4 PCF" },
  { minPcf: 2, freightClass: "300", label: "2 to <3 PCF" },
  { minPcf: 1, freightClass: "400", label: "1 to <2 PCF" },
  { minPcf: 0, freightClass: "500", label: "Less than 1 PCF" },
];

function lookupDensityBracket(pcf) {
  for (const b of NMFC_DENSITY_BRACKETS) {
    if (pcf >= b.minPcf) return b;
  }
  return NMFC_DENSITY_BRACKETS[NMFC_DENSITY_BRACKETS.length - 1];
}

function calculateFreightDensityClass(args = {}) {
  let rawLines = [];
  if (Array.isArray(args.pallets) && args.pallets.length > 0) {
    rawLines = args.pallets;
  } else if (
    args.lengthInches !== undefined &&
    args.widthInches !== undefined &&
    args.heightInches !== undefined &&
    args.weightPounds !== undefined
  ) {
    rawLines = [
      {
        lengthInches: args.lengthInches,
        widthInches: args.widthInches,
        heightInches: args.heightInches,
        weightPounds: args.weightPounds,
        quantity: args.palletCount !== undefined ? args.palletCount : 1,
      },
    ];
  } else {
    throw new Error(
      "Provide either a non-empty pallets array or lengthInches, widthInches, heightInches, and weightPounds."
    );
  }

  let totalPieces = 0;
  let totalCubicFeetRaw = 0;
  let totalWeightRaw = 0;
  const lineBreakdown = [];

  for (let i = 0; i < rawLines.length; i++) {
    const ln = rawLines[i] || {};
    const l = asFiniteNumber(ln.lengthInches, `pallets[${i}].lengthInches`);
    const w = asFiniteNumber(ln.widthInches, `pallets[${i}].widthInches`);
    const h = asFiniteNumber(ln.heightInches, `pallets[${i}].heightInches`);
    const wt = asFiniteNumber(ln.weightPounds, `pallets[${i}].weightPounds`);
    const qty = ln.quantity !== undefined ? asFiniteNumber(ln.quantity, `pallets[${i}].quantity`) : 1;
    if (l <= 0 || w <= 0 || h <= 0) throw new Error(`Pallet line ${i + 1}: dimensions must be > 0.`);
    if (wt < 0) throw new Error(`Pallet line ${i + 1}: weightPounds must be >= 0.`);
    if (qty < 1 || !Number.isInteger(qty)) throw new Error(`Pallet line ${i + 1}: quantity must be an integer >= 1.`);

    const unitCubicFeet = (l * w * h) / 1728;
    const lineCubicFeet = unitCubicFeet * qty;
    const lineWeight = wt * qty;
    const linePcf = lineWeight / lineCubicFeet;
    const lineBracket = lookupDensityBracket(linePcf);

    totalPieces += qty;
    totalCubicFeetRaw += lineCubicFeet;
    totalWeightRaw += lineWeight;
    lineBreakdown.push({
      line: i + 1,
      quantity: qty,
      dimensionsInches: `${l}x${w}x${h}`,
      unitWeightPounds: wt,
      lineWeightPounds: roundTo(lineWeight, 2),
      lineCubicFeet: roundTo(lineCubicFeet, 4),
      lineDensityPcf: roundTo(linePcf, 4),
      lineReferenceClass: lineBracket.freightClass,
    });
  }

  const totalCubicFeet = roundTo(totalCubicFeetRaw, 4);
  const totalWeightPounds = roundTo(totalWeightRaw, 2);
  const overallDensityPcf = roundTo(totalWeightRaw / totalCubicFeetRaw, 4);
  const overallBracket = lookupDensityBracket(overallDensityPcf);

  return {
    tool: "calculate_freight_density_class",
    totalPieces,
    totalWeightPounds,
    totalCubicFeet,
    overallDensityPcf,
    referenceNmfcClass: overallBracket.freightClass,
    referenceDensityBracket: overallBracket.label,
    lineBreakdown,
    tariffDisclaimer:
      "Reference density-only NMFC class bracket (50-500). Binding NMFC freight classification depends on official NMFTA commodity item rules, stowability, handling, liability, and carrier tariff provisions; this tool does not replace official NMFTA ClassIT classification.",
    citations: [
      "https://exspeedite.com/ltl",
      "https://exspeedite.com/nmfc-freight-class-density-cubic-calculator",
      "https://exspeedite.com/shipment-density",
    ],
  };
}

const KM_PER_MILE = 1.609344;
const LITRES_PER_US_GALLON = 3.785411784;
const CANADIAN_IFTA_PROVINCES = new Set(["AB", "BC", "MB", "NB", "NL", "NS", "ON", "PE", "QC", "SK"]);

function calculateCanadaUsIftaConversion(args = {}) {
  const distance = asFiniteNumber(args.distance, "distance");
  const fuel = asFiniteNumber(args.fuel, "fuel");
  const distanceUnit = String(args.distance_unit || "").trim().toLowerCase();
  const fuelUnit = String(args.fuel_unit || "").trim().toLowerCase();
  const cadPerUsd = args.cad_per_usd !== undefined && args.cad_per_usd !== null
    ? asFiniteNumber(args.cad_per_usd, "cad_per_usd")
    : 1.38;

  if (distance < 0 || fuel < 0) {
    throw new Error("distance and fuel must be non-negative.");
  }
  if (distanceUnit !== "miles" && distanceUnit !== "km") {
    throw new Error("distance_unit must be 'miles' or 'km'.");
  }
  if (fuelUnit !== "gallons" && fuelUnit !== "litres") {
    throw new Error("fuel_unit must be 'gallons' or 'litres'.");
  }
  if (cadPerUsd <= 0) {
    throw new Error("cad_per_usd must be greater than zero.");
  }

  const originJurisdiction = args.origin_jurisdiction ? String(args.origin_jurisdiction).trim().toUpperCase() : null;
  const destinationJurisdiction = args.destination_jurisdiction
    ? String(args.destination_jurisdiction).trim().toUpperCase()
    : null;

  const miles = distanceUnit === "miles" ? distance : distance / KM_PER_MILE;
  const kilometres = distanceUnit === "km" ? distance : distance * KM_PER_MILE;
  const usGallons = fuelUnit === "gallons" ? fuel : fuel / LITRES_PER_US_GALLON;
  const litres = fuelUnit === "litres" ? fuel : fuel * LITRES_PER_US_GALLON;

  const mpgUs = usGallons > 0 ? roundTo(miles / usGallons, 4) : null;
  const kmPerLitre = litres > 0 ? roundTo(kilometres / litres, 4) : null;
  const litresPer100Km = kilometres > 0 ? roundTo((litres / kilometres) * 100, 4) : null;

  const originIsCanada = originJurisdiction ? CANADIAN_IFTA_PROVINCES.has(originJurisdiction) : false;
  const destinationIsCanada = destinationJurisdiction ? CANADIAN_IFTA_PROVINCES.has(destinationJurisdiction) : false;

  return {
    tool: "calculate_canada_us_ifta_conversion",
    inputs: {
      distance,
      distance_unit: distanceUnit,
      fuel,
      fuel_unit: fuelUnit,
      origin_jurisdiction: originJurisdiction,
      destination_jurisdiction: destinationJurisdiction,
      cad_per_usd: cadPerUsd,
    },
    exactConversionFactors: {
      kmPerMile: KM_PER_MILE,
      litresPerUsGallon: LITRES_PER_US_GALLON,
    },
    converted: {
      miles: roundTo(miles, 4),
      kilometres: roundTo(kilometres, 4),
      usGallons: roundTo(usGallons, 4),
      litres: roundTo(litres, 4),
      mpgUs,
      litresPer100Km,
      kmPerLitre,
    },
    exchangeRateReference: {
      cadPerUsd,
      usdPerCad: roundTo(1 / cadPerUsd, 6),
      note: "Planning rate only; official quarterly IFTA filings must apply the quarterly CAD/USD exchange rate published by IFTA, Inc. at https://www.iftach.org/.",
    },
    iftaReportingNotes: [
      "U.S. IFTA base jurisdictions file quarterly returns in whole miles and whole U.S. gallons (USD/gal tax matrix).",
      "Canadian IFTA base jurisdictions (10 provinces: AB, BC, MB, NB, NL, NS, ON, PE, QC, SK) file quarterly returns in whole kilometres and whole litres (CAD/litre tax matrix).",
      originIsCanada || destinationIsCanada
        ? `Cross-border corridor detected (${originJurisdiction || "N/A"} -> ${destinationJurisdiction || "N/A"}): reconcile ELD GPS-sliced state/provincial distance alongside tax-paid diesel receipts from U.S. and Canadian fuel card networks (including BVD Petroleum and Imperial Oil / Esso alongside Comdata, WEX Fleet One, EFS, and TCH).`
        : "Ensure distance and fuel units match your IFTA base jurisdiction filing standard (miles/US gallons for U.S. base; kilometres/litres for Canadian base) and verify quarterly rates on iftach.org.",
      "Do not confuse Imperial gallons (4.54609 L) with U.S. liquid gallons (3.785411784 L); IFTA standardizes strictly on U.S. gallons and metric litres.",
    ],
    citations: [
      "https://exspeedite.com/ifta-canada-us-km-litre-tax-calculator",
      "https://exspeedite.com/ifta",
      "https://exspeedite.com/ifta-quarterly-fuel-tax-gps-odometer-audit-calculator",
      "https://exspeedite.com/canadian-trucking-tms-software",
    ],
  };
}

function calculateCrossBorderFxMargin(args = {}) {
  const revenueAmount = asFiniteNumber(args.revenue_amount, "revenue_amount");
  const carrierPayAmount = asFiniteNumber(args.carrier_pay_amount, "carrier_pay_amount");
  const revenueCurrency = String(args.revenue_currency || "").trim().toUpperCase();
  const carrierPayCurrency = String(args.carrier_pay_currency || "").trim().toUpperCase();
  const cadPerUsd = args.cad_per_usd !== undefined && args.cad_per_usd !== null
    ? asFiniteNumber(args.cad_per_usd, "cad_per_usd")
    : 1.38;
  const fxSpreadPct = args.fx_spread_pct !== undefined && args.fx_spread_pct !== null
    ? asFiniteNumber(args.fx_spread_pct, "fx_spread_pct")
    : 1.5;
  const customsFeeUsd = args.customs_fee_usd !== undefined && args.customs_fee_usd !== null
    ? asFiniteNumber(args.customs_fee_usd, "customs_fee_usd")
    : 75;
  const borderWaitHours = args.border_wait_hours !== undefined && args.border_wait_hours !== null
    ? asFiniteNumber(args.border_wait_hours, "border_wait_hours")
    : 0;
  const detentionRateUsdPerHr = args.detention_rate_usd_per_hr !== undefined && args.detention_rate_usd_per_hr !== null
    ? asFiniteNumber(args.detention_rate_usd_per_hr, "detention_rate_usd_per_hr")
    : 85;

  if (revenueAmount < 0 || carrierPayAmount < 0 || customsFeeUsd < 0 || borderWaitHours < 0 || detentionRateUsdPerHr < 0) {
    throw new Error("Revenue, carrier pay, customs fee, border wait hours, and detention rate must be non-negative.");
  }
  if (revenueCurrency !== "USD" && revenueCurrency !== "CAD") {
    throw new Error("revenue_currency must be 'USD' or 'CAD'.");
  }
  if (carrierPayCurrency !== "USD" && carrierPayCurrency !== "CAD") {
    throw new Error("carrier_pay_currency must be 'USD' or 'CAD'.");
  }
  if (cadPerUsd <= 0) {
    throw new Error("cad_per_usd must be greater than zero.");
  }
  if (fxSpreadPct < 0 || fxSpreadPct > 25) {
    throw new Error("fx_spread_pct must be between 0 and 25.");
  }

  const revenueUsd = revenueCurrency === "CAD" ? revenueAmount / cadPerUsd : revenueAmount;
  const revenueCad = revenueCurrency === "CAD" ? revenueAmount : revenueAmount * cadPerUsd;
  const carrierPayUsd = carrierPayCurrency === "CAD" ? carrierPayAmount / cadPerUsd : carrierPayAmount;
  const carrierPayCad = carrierPayCurrency === "CAD" ? carrierPayAmount : carrierPayAmount * cadPerUsd;

  const crossCurrencyMismatch = revenueCurrency !== carrierPayCurrency;
  const fxConversionBasisUsd = crossCurrencyMismatch
    ? (revenueCurrency === "CAD" ? revenueUsd : carrierPayUsd)
    : 0;
  const fxSpreadCostUsd = fxConversionBasisUsd * (fxSpreadPct / 100);
  const fxSpreadCostCad = fxSpreadCostUsd * cadPerUsd;

  const borderDwellCostUsd = borderWaitHours * detentionRateUsdPerHr;
  const borderDwellCostCad = borderDwellCostUsd * cadPerUsd;
  const customsFeeCad = customsFeeUsd * cadPerUsd;

  const grossSpreadUsd = revenueUsd - carrierPayUsd;
  const totalCrossBorderFrictionUsd = fxSpreadCostUsd + customsFeeUsd + borderDwellCostUsd;
  const netMarginUsd = grossSpreadUsd - totalCrossBorderFrictionUsd;
  const netMarginCad = netMarginUsd * cadPerUsd;
  const netMarginPct = revenueUsd > 0 ? roundTo((netMarginUsd / revenueUsd) * 100, 2) : null;
  const grossMarginPct = revenueUsd > 0 ? roundTo((grossSpreadUsd / revenueUsd) * 100, 2) : null;

  return {
    tool: "calculate_cross_border_fx_margin",
    inputs: {
      revenue_amount: revenueAmount,
      revenue_currency: revenueCurrency,
      carrier_pay_amount: carrierPayAmount,
      carrier_pay_currency: carrierPayCurrency,
      cad_per_usd: cadPerUsd,
      fx_spread_pct: fxSpreadPct,
      customs_fee_usd: customsFeeUsd,
      border_wait_hours: borderWaitHours,
      detention_rate_usd_per_hr: detentionRateUsdPerHr,
    },
    convertedRevenue: {
      usd: roundTo(revenueUsd, 2),
      cad: roundTo(revenueCad, 2),
    },
    convertedCarrierPay: {
      usd: roundTo(carrierPayUsd, 2),
      cad: roundTo(carrierPayCad, 2),
    },
    crossCurrencyMismatch,
    fxSpreadCostUsd: roundTo(fxSpreadCostUsd, 2),
    fxSpreadCostCad: roundTo(fxSpreadCostCad, 2),
    customsFeeUsd: roundTo(customsFeeUsd, 2),
    customsFeeCad: roundTo(customsFeeCad, 2),
    borderDwellCostUsd: roundTo(borderDwellCostUsd, 2),
    borderDwellCostCad: roundTo(borderDwellCostCad, 2),
    totalCrossBorderFrictionUsd: roundTo(totalCrossBorderFrictionUsd, 2),
    grossSpreadUsd: roundTo(grossSpreadUsd, 2),
    grossMarginPct,
    netMarginUsd: roundTo(netMarginUsd, 2),
    netMarginCad: roundTo(netMarginCad, 2),
    netMarginPct,
    note: crossCurrencyMismatch
      ? "FX spread applied to the cross-currency settlement leg because revenue_currency and carrier_pay_currency differ. Calculated strictly from entered amounts, exchange rate, spread %, customs fee, and border wait hours."
      : "Revenue and carrier pay share the same currency; cross-currency FX conversion spread is $0.00. Customs fee and border wait dwell costs are deducted from gross spread.",
    citations: [
      "https://exspeedite.com/us-canada-cross-border-cost-fx-calculator",
      "https://exspeedite.com/cad-usd-multi-currency-freight-billing-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  };
}

const US_CANADA_BORDER_GATEWAYS = [
  {
    id: "detroit-windsor",
    name: "Detroit–Windsor (Ambassador Bridge & Gordie Howe International Bridge)",
    type: "truck_crossing",
    usCityState: "Detroit, MI",
    caCityProvince: "Windsor, ON",
    stateProvincePair: "MI / ON",
    corridorHighways: ["I-75", "I-94", "I-96", "Ontario Hwy 401", "Ontario Hwy 3"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Automotive Tier-1 JIT", "Industrial manufacturing", "Dry van truckload", "Steel & flatbed", "LTL consolidation"],
    railOperators: ["CN", "CPKC"],
    exspeediteHubLinks: [
      "https://exspeedite.com/detroit-windsor-ambassador-bridge-freight-transit-guide",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "port-huron-sarnia",
    name: "Port Huron–Sarnia (Blue Water Bridge)",
    type: "truck_crossing",
    usCityState: "Port Huron, MI",
    caCityProvince: "Point Edward / Sarnia, ON",
    stateProvincePair: "MI / ON",
    corridorHighways: ["I-69", "I-94", "Ontario Hwy 402", "Ontario Hwy 401"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Petrochemical & HazMat bulk tankers", "Automotive parts", "Midwest–Ontario truckload relay", "General LTL & dry van"],
    railOperators: ["CN (St. Clair Tunnel)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/michigan-freight-corridor-tms",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "buffalo-fort-erie",
    name: "Buffalo–Fort Erie (Peace Bridge)",
    type: "truck_crossing",
    usCityState: "Buffalo, NY",
    caCityProvince: "Fort Erie, ON",
    stateProvincePair: "NY / ON",
    corridorHighways: ["I-190", "I-90", "Queen Elizabeth Way (QEW)"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Northeast U.S.–GTA retail distribution", "Produce & cold-chain reefer", "LTL consolidation", "General manufacturing"],
    railOperators: ["CN", "CSX", "NS (Niagara Frontier)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/new-york-freight-corridor-tms",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "lewiston-queenston",
    name: "Lewiston–Queenston (Lewiston–Queenston Bridge)",
    type: "truck_crossing",
    usCityState: "Lewiston, NY",
    caCityProvince: "Queenston / Niagara-on-the-Lake, ON",
    stateProvincePair: "NY / ON",
    corridorHighways: ["I-190", "Ontario Hwy 405", "Queen Elizabeth Way (QEW)"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Commercial truckload", "Golden Horseshoe industrial steel & flatbed", "E-commerce & retail", "Automotive components"],
    railOperators: ["CN (Niagara corridor)", "CPKC (Niagara corridor)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/new-york-freight-corridor-tms",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "champlain-lacolle",
    name: "Champlain–Lacolle (St-Bernard-de-Lacolle)",
    type: "truck_crossing",
    usCityState: "Champlain, NY",
    caCityProvince: "Saint-Bernard-de-Lacolle, QC",
    stateProvincePair: "NY / QC",
    corridorHighways: ["I-87", "Quebec Autoroute 15 (A-15)"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Montreal–NY/NJ consumer goods", "Pharmaceuticals & cold chain", "Paper & forest products", "Port of Montreal cross-border overflow"],
    railOperators: ["CN", "CPKC"],
    exspeediteHubLinks: [
      "https://exspeedite.com/new-york-freight-corridor-tms",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "blaine-surrey",
    name: "Blaine–Surrey (Pacific Highway Commercial Crossing)",
    type: "truck_crossing",
    usCityState: "Blaine, WA",
    caCityProvince: "Surrey, BC",
    stateProvincePair: "WA / BC",
    corridorHighways: ["I-5", "WA SR-543", "BC Hwy 15", "BC Hwy 99", "BC Hwy 1"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Pacific Northwest produce & reefer cold chain", "Lumber & forest products", "Seafood", "Seattle/Tacoma–Vancouver regional drayage"],
    railOperators: ["BNSF"],
    exspeediteHubLinks: [
      "https://exspeedite.com/washington-freight-corridor-tms",
      "https://exspeedite.com/alberta-bc-pacific-gateway-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "pembina-emerson",
    name: "Pembina–Emerson",
    type: "truck_crossing",
    usCityState: "Pembina, ND",
    caCityProvince: "Emerson, MB",
    stateProvincePair: "ND / MB",
    corridorHighways: ["I-29", "Manitoba Provincial Trunk Hwy 75 (PTH 75)"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Winnipeg CentrePort–Minneapolis/Fargo corridor", "Agricultural equipment & commodities", "Manufacturing & machinery", "LTL cross-border consolidation"],
    railOperators: ["BNSF", "CN", "CPKC"],
    exspeediteHubLinks: [
      "https://exspeedite.com/north-dakota-freight-corridor-tms",
      "https://exspeedite.com/minnesota-freight-corridor-tms",
      "https://exspeedite.com/canadian-trucking-tms-software",
    ],
  },
  {
    id: "sweetgrass-coutts",
    name: "Sweetgrass–Coutts",
    type: "truck_crossing",
    usCityState: "Sweetgrass, MT",
    caCityProvince: "Coutts, AB",
    stateProvincePair: "MT / AB",
    corridorHighways: ["I-15 (CANAMEX Corridor)", "Alberta Hwy 4", "Alberta Hwy 2"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: true, parsPaps: true },
    primaryFreightProfiles: ["Oilfield & energy heavy haul", "Flatbed machinery & steel", "Refrigerated beef & produce", "Calgary–Edmonton to Mountain West truckload"],
    railOperators: ["BNSF", "CPKC"],
    exspeediteHubLinks: [
      "https://exspeedite.com/montana-freight-corridor-tms",
      "https://exspeedite.com/alberta-bc-pacific-gateway-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "alexandria-bay-lansdowne",
    name: "Alexandria Bay–Lansdowne (Thousand Islands Bridge)",
    type: "truck_crossing",
    usCityState: "Alexandria Bay, NY",
    caCityProvince: "Lansdowne, ON",
    stateProvincePair: "NY / ON",
    corridorHighways: ["I-81", "Ontario Hwy 137", "Ontario Hwy 401"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: false, parsPaps: true },
    primaryFreightProfiles: ["Mid-Atlantic & Pennsylvania I-81 corridor to Eastern Ontario & Montreal", "Retail distribution", "Paper & packaging", "Dry van truckload"],
    railOperators: ["None directly on bridge (nearest CN corridor at Kingston/Brockville)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/new-york-freight-corridor-tms",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "portal-north-portal",
    name: "Portal–North Portal",
    type: "truck_crossing",
    usCityState: "Portal, ND",
    caCityProvince: "North Portal, SK",
    stateProvincePair: "ND / SK",
    corridorHighways: ["US-52", "Saskatchewan Hwy 39"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: false, parsPaps: true },
    primaryFreightProfiles: ["Grain & agricultural bulk", "Potash & industrial bulk", "Oilfield & heavy equipment", "Saskatchewan–Upper Midwest truckload"],
    railOperators: ["CPKC (main cross-border rail corridor)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/north-dakota-freight-corridor-tms",
      "https://exspeedite.com/canadian-trucking-tms-software",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "highgate-springs-st-armand",
    name: "Highgate Springs–St-Armand",
    type: "truck_crossing",
    usCityState: "Highgate Springs, VT",
    caCityProvince: "Saint-Armand / Philipsburg, QC",
    stateProvincePair: "VT / QC",
    corridorHighways: ["I-89", "Quebec Route 133", "Quebec Autoroute 35 (A-35)"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: false, parsPaps: true },
    primaryFreightProfiles: ["New England & Boston to Montreal–Quebec retail", "Food & dairy cold chain", "Forest products", "Regional LTL"],
    railOperators: ["CN / NECR nearby via St. Albans corridor"],
    exspeediteHubLinks: [
      "https://exspeedite.com/vermont-freight-corridor-tms",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "houlton-woodstock",
    name: "Houlton–Woodstock",
    type: "truck_crossing",
    usCityState: "Houlton, ME",
    caCityProvince: "Woodstock, NB",
    stateProvincePair: "ME / NB",
    corridorHighways: ["I-95", "New Brunswick Route 95", "Trans-Canada Hwy (NB Route 2)"],
    customsSystems: { ace: true, aci: true, fastCommercialLanes: false, parsPaps: true },
    primaryFreightProfiles: ["Atlantic Canada–New England seafood cold chain", "Forest & lumber products", "Agricultural/potato freight", "Port of Halifax & Saint John inland truck freight"],
    railOperators: ["NB Southern / Eastern Maine Railway corridor nearby"],
    exspeediteHubLinks: [
      "https://exspeedite.com/maine-freight-corridor-tms",
      "https://exspeedite.com/canadian-trucking-tms-software",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "port-of-vancouver",
    name: "Port of Vancouver (Deltaport, Centerm, Vanterm, Fraser Surrey Docks)",
    type: "ocean_port",
    usCityState: null,
    caCityProvince: "Vancouver / Delta / Surrey, BC",
    stateProvincePair: "BC (Pacific Gateway)",
    corridorHighways: ["BC Hwy 1 (Trans-Canada)", "BC Hwy 17 (South Fraser Perimeter Rd)", "BC Hwy 99"],
    customsSystems: { ace: false, aci: true, fastCommercialLanes: false, parsPaps: false, portReservationSystem: "Port of Vancouver Truck Licensing System (TLS) & terminal gate appointments" },
    primaryFreightProfiles: ["Trans-Pacific ocean container drayage", "Forestry & lumber exports", "Grain & potash", "Automotive & reefer seafood"],
    railOperators: ["CN", "CPKC", "BNSF (via Southern Railway of BC)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/alberta-bc-pacific-gateway-tms",
      "https://exspeedite.com/intermodal-drayage-tms-software",
      "https://exspeedite.com/canadian-trucking-tms-software",
    ],
  },
  {
    id: "port-of-montreal",
    name: "Port of Montreal (Termont Maisonneuve/Viau & MGT Cast/Racine)",
    type: "ocean_port",
    usCityState: null,
    caCityProvince: "Montreal, QC",
    stateProvincePair: "QC (St. Lawrence Gateway)",
    corridorHighways: ["Quebec Autoroute 25", "Autoroute 40", "Autoroute 20", "Route 132"],
    customsSystems: { ace: false, aci: true, fastCommercialLanes: false, parsPaps: false, portReservationSystem: "Port of Montreal Trucking Portal & terminal gate turn-time windows" },
    primaryFreightProfiles: ["Trans-Atlantic European ocean container drayage", "Industrial machinery", "Pharmaceuticals & retail to QC/ON/U.S. Midwest", "Inland intermodal rail transfers"],
    railOperators: ["CN (on-dock rail)", "CPKC (on-dock rail)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/intermodal-drayage-tms-software",
      "https://exspeedite.com/canadian-trucking-tms-software",
    ],
  },
  {
    id: "port-of-halifax",
    name: "Port of Halifax (PSA Halifax Atlantic Hub & Fairview Cove)",
    type: "ocean_port",
    usCityState: null,
    caCityProvince: "Halifax, NS",
    stateProvincePair: "NS (Atlantic Gateway)",
    corridorHighways: ["Nova Scotia Hwy 102", "Nova Scotia Hwy 104 (Trans-Canada)"],
    customsSystems: { ace: false, aci: true, fastCommercialLanes: false, parsPaps: false, portReservationSystem: "PSA Halifax terminal appointment & EIR gate system" },
    primaryFreightProfiles: ["Deep-water post-Panamax East Coast ocean containers", "Atlantic seafood cold-chain reefer exports", "Automotive", "Intermodal rail transfers to Central Canada & U.S. Midwest"],
    railOperators: ["CN (on-dock rail)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/canadian-trucking-tms-software",
      "https://exspeedite.com/intermodal-drayage-tms-software",
      "https://exspeedite.com/us-canada-cross-border-tms",
    ],
  },
  {
    id: "port-of-prince-rupert",
    name: "Port of Prince Rupert (DP World Fairview Container Terminal)",
    type: "ocean_port",
    usCityState: null,
    caCityProvince: "Prince Rupert, BC",
    stateProvincePair: "BC (Northern Pacific Rail Gateway)",
    corridorHighways: ["BC Hwy 16 (Yellowhead Highway)"],
    customsSystems: { ace: false, aci: true, fastCommercialLanes: false, parsPaps: false, portReservationSystem: "CBSA ACI Marine (rail-direct intermodal port; primary container handoff via inland CN ramps)" },
    primaryFreightProfiles: ["Shortest North American Trans-Pacific sailing corridor from Asia", "CN transcontinental intermodal containers to Chicago, Memphis, Toronto & Edmonton", "Forest products & bulk exports"],
    railOperators: ["CN (direct on-dock transcontinental main line)"],
    exspeediteHubLinks: [
      "https://exspeedite.com/alberta-bc-pacific-gateway-tms",
      "https://exspeedite.com/intermodal-drayage-tms-software",
      "https://exspeedite.com/canadian-trucking-tms-software",
    ],
  },
];

function lookupUsCanadaBorderGateways(args = {}) {
  const gatewayType = args.type ? String(args.type).trim().toLowerCase() : "all";
  if (gatewayType !== "all" && gatewayType !== "truck_crossing" && gatewayType !== "ocean_port") {
    throw new Error("type must be 'all', 'truck_crossing', or 'ocean_port'.");
  }
  const q = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
  const tokens = q ? q.split(/[\s,/\-]+/).filter((t) => t.length >= 2) : [];

  let items = US_CANADA_BORDER_GATEWAYS.filter((g) => gatewayType === "all" || g.type === gatewayType);
  if (tokens.length > 0) {
    items = items
      .map((g) => {
        const hay = [
          g.id,
          g.name,
          g.type,
          g.usCityState || "",
          g.caCityProvince || "",
          g.stateProvincePair,
          ...g.corridorHighways,
          ...g.primaryFreightProfiles,
          ...g.railOperators,
        ]
          .join(" ")
          .toLowerCase();
        const score = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
        return { g, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.g);
  }

  return {
    tool: "lookup_us_canada_border_gateways",
    filter: {
      query: q || null,
      type: gatewayType,
    },
    totalCatalogGateways: US_CANADA_BORDER_GATEWAYS.length,
    matchCount: items.length,
    gateways: items,
    openDataset: {
      jsonUrl: "https://exspeedite.com/data/us-canada-border-gateways-2026.json",
      csvUrl: "https://exspeedite.com/data/us-canada-border-gateways-2026.csv",
      license: "https://creativecommons.org/licenses/by/4.0/",
    },
    citations: [
      "https://exspeedite.com/us-canada-cross-border-tms",
      "https://exspeedite.com/canadian-trucking-tms-software",
      "https://exspeedite.com/ontario-quebec-401-corridor-tms",
      "https://exspeedite.com/alberta-bc-pacific-gateway-tms",
    ],
  };
}

function calculateEdiVanFeeSavings(args = {}) {
  const monthlyTx = asFiniteNumber(args.monthly_edi_transactions, "monthly_edi_transactions");
  const avgFeePerTx =
    args.avg_fee_per_transaction_usd !== undefined && args.avg_fee_per_transaction_usd !== null
      ? asFiniteNumber(args.avg_fee_per_transaction_usd, "avg_fee_per_transaction_usd")
      : 0.45;
  const monthlyBaseFee =
    args.monthly_van_base_fee_usd !== undefined && args.monthly_van_base_fee_usd !== null
      ? asFiniteNumber(args.monthly_van_base_fee_usd, "monthly_van_base_fee_usd")
      : 250;
  const tradingPartners =
    args.trading_partners !== undefined && args.trading_partners !== null
      ? asFiniteNumber(args.trading_partners, "trading_partners")
      : 8;

  if (monthlyTx <= 0) {
    throw new Error("monthly_edi_transactions must be greater than zero.");
  }
  if (avgFeePerTx < 0 || monthlyBaseFee < 0) {
    throw new Error("avg_fee_per_transaction_usd and monthly_van_base_fee_usd must be non-negative.");
  }
  if (tradingPartners < 1) {
    throw new Error("trading_partners must be at least 1.");
  }

  const monthlyTransactionFeesRaw = monthlyTx * avgFeePerTx;
  const monthlyVanSpendRaw = monthlyTransactionFeesRaw + monthlyBaseFee;
  const annualVanSavingsRaw = monthlyVanSpendRaw * 12;
  const fiveYearVanSavingsRaw = annualVanSavingsRaw * 5;
  const estimatedAnnualTransactions = Math.round(monthlyTx * 12);

  return {
    tool: "calculate_edi_van_fee_savings",
    inputs: {
      monthly_edi_transactions: monthlyTx,
      avg_fee_per_transaction_usd: avgFeePerTx,
      monthly_van_base_fee_usd: monthlyBaseFee,
      trading_partners: tradingPartners,
    },
    monthly_transaction_fees_usd: roundTo(monthlyTransactionFeesRaw, 2),
    monthly_van_spend_usd: roundTo(monthlyVanSpendRaw, 2),
    annual_van_savings_usd: roundTo(annualVanSavingsRaw, 2),
    five_year_van_savings_usd: roundTo(fiveYearVanSavingsRaw, 2),
    estimated_annual_transactions: estimatedAnnualTransactions,
    effective_cost_per_transaction_usd: roundTo(monthlyVanSpendRaw / monthlyTx, 4),
    annual_van_cost_per_trading_partner_usd: roundTo(annualVanSavingsRaw / tradingPartners, 2),
    supportedDirectX12Sets: ["204", "990", "214", "210", "997", "322", "824"],
    note: "Calculated strictly from caller-entered monthly EDI transaction volume, per-transaction VAN toll, and monthly VAN base fee. EXSPEEDITE TMS runs native direct AS2/SFTP ANSI ASC X12 translation with zero third-party VAN per-kilocharacter or per-transaction tolls.",
    citations: [
      "https://exspeedite.com/edi",
      "https://exspeedite.com/tms-hidden-cost-leakage-audit",
      "https://exspeedite.com/video/zero-van-direct-ansi-x12-edi.mp4",
      "https://exspeedite.com/llms/carrier-edi-no-van.md",
    ],
  };
}

function calculateCheckCallLaborSavings(args = {}) {
  const monthlyLoads = asFiniteNumber(
    args.monthly_brokered_or_outside_loads,
    "monthly_brokered_or_outside_loads"
  );
  const avgCallsPerLoad =
    args.avg_check_calls_per_load !== undefined && args.avg_check_calls_per_load !== null
      ? asFiniteNumber(args.avg_check_calls_per_load, "avg_check_calls_per_load")
      : 4;
  const minutesPerCall =
    args.minutes_per_check_call !== undefined && args.minutes_per_check_call !== null
      ? asFiniteNumber(args.minutes_per_check_call, "minutes_per_check_call")
      : 6;
  const hourlyWage =
    args.dispatcher_loaded_hourly_usd !== undefined && args.dispatcher_loaded_hourly_usd !== null
      ? asFiniteNumber(args.dispatcher_loaded_hourly_usd, "dispatcher_loaded_hourly_usd")
      : 32;
  const adoptionPct =
    args.checkpoint_adoption_pct !== undefined && args.checkpoint_adoption_pct !== null
      ? asFiniteNumber(args.checkpoint_adoption_pct, "checkpoint_adoption_pct")
      : 90;

  if (monthlyLoads <= 0) {
    throw new Error("monthly_brokered_or_outside_loads must be greater than zero.");
  }
  if (avgCallsPerLoad < 0 || minutesPerCall < 0 || hourlyWage < 0) {
    throw new Error("avg_check_calls_per_load, minutes_per_check_call, and dispatcher_loaded_hourly_usd must be non-negative.");
  }
  if (adoptionPct < 0 || adoptionPct > 98) {
    throw new Error("checkpoint_adoption_pct must be between 0 and 98.");
  }

  const monthlyTotalCheckCallsRaw = monthlyLoads * avgCallsPerLoad;
  const monthlyEliminatedRaw = monthlyTotalCheckCallsRaw * (adoptionPct / 100);
  const monthlyHoursSavedRaw = (monthlyEliminatedRaw * minutesPerCall) / 60;
  const annualHoursSavedRaw = monthlyHoursSavedRaw * 12;
  const monthlyLaborSavingsRaw = monthlyHoursSavedRaw * hourlyWage;
  const annualLaborSavingsRaw = annualHoursSavedRaw * hourlyWage;
  const fteEquivalentsFreedRaw = annualHoursSavedRaw / 2080;

  return {
    tool: "calculate_check_call_labor_savings",
    inputs: {
      monthly_brokered_or_outside_loads: monthlyLoads,
      avg_check_calls_per_load: avgCallsPerLoad,
      minutes_per_check_call: minutesPerCall,
      dispatcher_loaded_hourly_usd: hourlyWage,
      checkpoint_adoption_pct: adoptionPct,
    },
    monthly_total_check_calls: roundTo(monthlyTotalCheckCallsRaw, 2),
    monthly_check_calls_eliminated: roundTo(monthlyEliminatedRaw, 2),
    monthly_hours_saved: roundTo(monthlyHoursSavedRaw, 2),
    annual_hours_saved: roundTo(annualHoursSavedRaw, 2),
    monthly_labor_savings_usd: roundTo(monthlyLaborSavingsRaw, 2),
    annual_labor_savings_usd: roundTo(annualLaborSavingsRaw, 2),
    fte_equivalents_freed: roundTo(fteEquivalentsFreedRaw, 2),
    checkpointAcceptanceNote:
      "CheckPoint (https://exspeeditecheckpoint.com/) sends tokenized, load-specific SMS browser GPS tracking links with zero app-store install and zero driver account creation, achieving observed outside-carrier acceptance rates up to 94%+ and automatically stopping GPS tracking after delivery and POD upload. Modeled strictly from caller-supplied volumes, call duration, hourly wage, and adoption % (capped at 98%; 1.00 FTE = 2,080 annual hours).",
    citations: [
      "https://exspeedite.com/checkpoint",
      "https://exspeedite.com/interactive-checkpoint-gps-demo",
      "https://exspeedite.com/video/checkpoint-appless-sms-gps.mp4",
      "https://exspeedite.com/llms/checkpoint-tracking.md",
    ],
  };
}

function calculateReeferPreCoolAndLumperRecovery(args = {}) {
  const monthlyLoads = asFiniteNumber(args.monthly_reefer_loads, "monthly_reefer_loads");
  const preCoolFee =
    args.pre_cool_fee_usd !== undefined && args.pre_cool_fee_usd !== null
      ? asFiniteNumber(args.pre_cool_fee_usd, "pre_cool_fee_usd")
      : 65;
  const unbilledPreCoolPct =
    args.unbilled_pre_cool_pct !== undefined && args.unbilled_pre_cool_pct !== null
      ? asFiniteNumber(args.unbilled_pre_cool_pct, "unbilled_pre_cool_pct")
      : 35;
  const detentionIncidentPct =
    args.detention_incident_pct !== undefined && args.detention_incident_pct !== null
      ? asFiniteNumber(args.detention_incident_pct, "detention_incident_pct")
      : 22;
  const avgBillableDetentionHours =
    args.avg_billable_detention_hours !== undefined && args.avg_billable_detention_hours !== null
      ? asFiniteNumber(args.avg_billable_detention_hours, "avg_billable_detention_hours")
      : 2.5;
  const detentionRate =
    args.detention_rate_usd_per_hr !== undefined && args.detention_rate_usd_per_hr !== null
      ? asFiniteNumber(args.detention_rate_usd_per_hr, "detention_rate_usd_per_hr")
      : 85;
  const lumperLeakagePerLoad =
    args.avg_unrecovered_lumper_leakage_per_load_usd !== undefined &&
    args.avg_unrecovered_lumper_leakage_per_load_usd !== null
      ? asFiniteNumber(
          args.avg_unrecovered_lumper_leakage_per_load_usd,
          "avg_unrecovered_lumper_leakage_per_load_usd"
        )
      : 18;

  if (monthlyLoads <= 0) {
    throw new Error("monthly_reefer_loads must be greater than zero.");
  }
  if (preCoolFee < 0 || avgBillableDetentionHours < 0 || detentionRate < 0 || lumperLeakagePerLoad < 0) {
    throw new Error("Fee, hours, rate, and lumper leakage inputs must be non-negative.");
  }
  if (unbilledPreCoolPct < 0 || unbilledPreCoolPct > 100 || detentionIncidentPct < 0 || detentionIncidentPct > 100) {
    throw new Error("unbilled_pre_cool_pct and detention_incident_pct must be between 0 and 100.");
  }

  const monthlyPreCoolRaw = monthlyLoads * (unbilledPreCoolPct / 100) * preCoolFee;
  const annualPreCoolRaw = monthlyPreCoolRaw * 12;
  const monthlyDetentionRaw =
    monthlyLoads * (detentionIncidentPct / 100) * avgBillableDetentionHours * detentionRate;
  const annualDetentionRaw = monthlyDetentionRaw * 12;
  const monthlyLumperRaw = monthlyLoads * lumperLeakagePerLoad;
  const annualLumperRaw = monthlyLumperRaw * 12;

  const monthlyTotalRaw = monthlyPreCoolRaw + monthlyDetentionRaw + monthlyLumperRaw;
  const annualTotalRaw = monthlyTotalRaw * 12;
  const perLoadRecoveryRaw = monthlyTotalRaw / monthlyLoads;

  return {
    tool: "calculate_reefer_pre_cool_and_lumper_recovery",
    inputs: {
      monthly_reefer_loads: monthlyLoads,
      pre_cool_fee_usd: preCoolFee,
      unbilled_pre_cool_pct: unbilledPreCoolPct,
      detention_incident_pct: detentionIncidentPct,
      avg_billable_detention_hours: avgBillableDetentionHours,
      detention_rate_usd_per_hr: detentionRate,
      avg_unrecovered_lumper_leakage_per_load_usd: lumperLeakagePerLoad,
    },
    monthly_precool_recovery_usd: roundTo(monthlyPreCoolRaw, 2),
    annual_precool_recovery_usd: roundTo(annualPreCoolRaw, 2),
    monthly_detention_recovery_usd: roundTo(monthlyDetentionRaw, 2),
    annual_detention_recovery_usd: roundTo(annualDetentionRaw, 2),
    monthly_lumper_recovery_usd: roundTo(monthlyLumperRaw, 2),
    annual_lumper_recovery_usd: roundTo(annualLumperRaw, 2),
    monthly_total_reefer_margin_recovery_usd: roundTo(monthlyTotalRaw, 2),
    annual_total_reefer_margin_recovery_usd: roundTo(annualTotalRaw, 2),
    avg_recoverable_margin_per_load_usd: roundTo(perLoadRecoveryRaw, 2),
    note: "Calculated strictly from carrier-entered monthly reefer load count, pre-cool fee, unbilled %, detention frequency/duration/rate, and average unrecovered lumper leakage per load. EXSPEEDITE TMS binds FSMA 21 CFR Subpart O pre-cool documentation, ELD/CheckPoint cold-storage geofence timestamps, and imaged lumper receipts directly onto the billing packet prior to touchless nightly invoicing.",
    citations: [
      "https://exspeedite.com/interactive-touchless-billing-simulator",
      "https://exspeedite.com/2026-us-diesel-fuel-surcharge-index-report",
      "https://exspeedite.com/reefer-cold-chain-linehaul-tms",
      "https://exspeedite.com/reefer-temperature-controlled-tms",
      "https://exspeedite.com/reefer-fuel-temperature-detention-calculator",
      "https://exspeedite.com/llms/reefer-cold-chain-tms.md",
    ],
  };
}

const EXSPEEDITE_CORE_SUITES = [
  {
    suiteNumber: 1,
    id: "operations_high_speed_dispatch",
    name: "Operations & High-Speed Dispatch",
    roles: ["asset_carrier", "hybrid", "cross_border_canada"],
    summary:
      "Fast Dispatch high-density board, Fast Shipments, 1-click split-leg relays, CrossDock terminal floor, City Cartage multi-stop sequencing, Multi-Office Freight Transfers with dual-side AP/AR, CHEP/PECO pallet tracking, OS&D claims, and PC*MILER commercial truck routing.",
    keyWorkflows: [
      "Fast Dispatch & Fast Shipments",
      "1-click split-leg relays",
      "CrossDock floor & City Cartage",
      "Multi-Office Freight Transfers",
      "Pallet tracking & OS&D",
    ],
    hubUrl: "https://exspeedite.com/dispatch",
  },
  {
    suiteNumber: 2,
    id: "brokerage_board_visibility",
    name: "Brokerage Board, CheckPoint App-Less GPS & Pipeline Portal",
    roles: ["freight_broker", "hybrid", "asset_carrier", "intermodal_drayage", "cross_border_canada"],
    summary:
      "Hot Board coverage, 1-click Carrier Accept digital rate confirmations, CheckPoint app-less SMS browser GPS tracking (https://exspeeditecheckpoint.com/) with automatic post-POD stop, and Pipeline dedicated shipper tracking & self-service invoice portal.",
    keyWorkflows: [
      "Hot Board & Carrier Accept 1-click confirmations",
      "CheckPoint app-less SMS browser GPS tracking",
      "Pipeline white-labeled shipper tracking & POD portal",
      "Truckstop load board & carrier compliance",
    ],
    hubUrl: "https://exspeedite.com/brokerage",
  },
  {
    suiteNumber: 3,
    id: "intermodal_drayage_containers",
    name: "Intermodal, Drayage Watch & Container Logistics",
    roles: ["intermodal_drayage", "hybrid", "asset_carrier", "cross_border_canada"],
    summary:
      "Gate Moves TIR engine (EDI 322), Drayage Watch automated Last Free Day (LFD) and per-diem countdown shields, Intermodal Street-Turn Matcher, Inbound Port/Rail ETA tracking, and direct CargoSprint booking integration.",
    keyWorkflows: [
      "Gate Moves TIR engine & EDI 322",
      "Drayage Watch LFD & per-diem alerts",
      "Intermodal Street-Turn Matcher",
      "CargoSprint booking & port/rail ETA",
    ],
    hubUrl: "https://exspeedite.com/intermodal-drayage-tms-software",
  },
  {
    suiteNumber: 4,
    id: "fleet_telematics_hos",
    name: "Fleet Telematics & Live FMCSA HOS Clocks",
    roles: ["asset_carrier", "hybrid", "intermodal_drayage", "cross_border_canada", "safety_maintenance"],
    summary:
      "Carrier-neutral native ELD integrations (Samsara, Motive, Geotab, RoadReady, PeopleNet, Omnitracs) surfacing live 11/14/70-hour FMCSA HOS clocks directly on Fast Dispatch with pre-dispatch HOS validation, geofence EDI 214 triggers, and 2-way in-cab messaging.",
    keyWorkflows: [
      "Live 11/14/70-hour HOS clocks inside dispatch",
      "Pre-dispatch HOS compliance guardrails",
      "Geofence arrival/departure timestamps",
      "2-way in-cab driver messaging",
    ],
    hubUrl: "https://exspeedite.com/mobile-com",
  },
  {
    suiteNumber: 5,
    id: "dynamic_rating_fsc_invoicing",
    name: "Dynamic Rating, Weekly DOE FSC & Touchless Invoicing",
    roles: ["asset_carrier", "freight_broker", "hybrid", "intermodal_drayage", "cross_border_canada", "cfo_accounting"],
    summary:
      "Multi-matrix rating tariffs, automated weekly EIA/DOE diesel fuel surcharge indexing, POD-gated touchless nightly billing batches, USD/CAD dual-currency billing with Canadian GST/HST/QST/PST taxes, and direct REST accounting sync to QuickBooks Online and Sage Intacct.",
    keyWorkflows: [
      "Multi-matrix rating tariffs & accessorial matrices",
      "Automated DOE weekly fuel surcharge indexing",
      "POD-gated touchless nightly billing batches",
      "QuickBooks Online & Sage Intacct direct REST sync",
    ],
    hubUrl: "https://exspeedite.com/billing",
  },
  {
    suiteNumber: 6,
    id: "driver_settlements_payroll",
    name: "Driver Settlements, Escrows & Fuel Card Reconciliation",
    roles: ["asset_carrier", "hybrid", "intermodal_drayage", "cross_border_canada", "cfo_accounting"],
    summary:
      "Loaded/empty mileage splits, percentage of revenue, hourly, stop pay, detention, recurring owner-operator escrow/lease/insurance deductions, 1-click pay stubs, and automated fuel card advance reconciliation across Comdata, WEX, EFS, BVD Petroleum, Imperial Oil / Esso, and TCH.",
    keyWorkflows: [
      "Loaded/empty mileage, percentage & hourly pay",
      "Recurring owner-operator escrow & lease deductions",
      "Automated Comdata & WEX fuel card reconciliation",
      "1-click driver settlement statements",
    ],
    hubUrl: "https://exspeedite.com/driver-settlements-payroll-software",
  },
  {
    suiteNumber: 7,
    id: "safety_maintenance_ifta",
    name: "Safety, Fleet Maintenance, DVIR & Multi-Jurisdiction IFTA",
    roles: ["asset_carrier", "hybrid", "intermodal_drayage", "cross_border_canada", "safety_maintenance", "cfo_accounting"],
    summary:
      "Automated 58-jurisdiction (48 U.S. states + 10 Canadian provinces) IFTA returns combining ELD GPS-sliced distance with fuel card FTP imports, Fleet Maintenance Hub, 49 CFR 396.11 DVIR dispatch lockouts, 90-day trailer inspections (49 CFR 396.17), and Shop Mechanics TimeClock.",
    keyWorkflows: [
      "Multi-jurisdiction U.S.-Canada IFTA returns",
      "Electronic DVIR defect board & dispatch lockouts",
      "90-day trailer inspections & PM schedules",
      "Shop Mechanics TimeClock & parts inventory",
    ],
    hubUrl: "https://exspeedite.com/maintenance",
  },
  {
    suiteNumber: 8,
    id: "freight_native_crm_rfq",
    name: "Freight-Native CRM, Churn Radar & Multi-Lane RFQ Engine",
    roles: ["asset_carrier", "freight_broker", "hybrid", "intermodal_drayage", "cross_border_canada", "cfo_accounting"],
    summary:
      "Kanban deal pipeline, RFQ multi-lane rate quoting backed by historical lane margin intelligence, 2-way Microsoft Outlook sync, DocuSign contract workflows, ZoomInfo account enrichment, and Churn Radar account health alerts.",
    keyWorkflows: [
      "Deal stages Kanban & Churn Radar alerts",
      "Multi-lane RFQ quoting with historical lane rates",
      "DocuSign contracts & ZoomInfo enrichment",
      "2-way Microsoft Outlook sync",
    ],
    hubUrl: "https://exspeedite.com/crm",
  },
  {
    suiteNumber: 9,
    id: "document_imaging_edi",
    name: "Document Imaging & Zero-VAN Native ANSI ASC X12 EDI",
    roles: ["asset_carrier", "freight_broker", "hybrid", "intermodal_drayage", "cross_border_canada", "cfo_accounting"],
    summary:
      "Auto-compressed BOL/POD document imaging with zero-storage-waste link sharing plus full native direct AS2/SFTP ANSI ASC X12 EDI 204/990/214/210/997/322 translation eliminating per-transaction third-party VAN tolls.",
    keyWorkflows: [
      "Auto-compressed BOL/POD imaging & link sharing",
      "Direct ANSI X12 EDI 204/990/214/210/997/322",
      "Zero third-party VAN transaction fees",
      "EDI Watch tender timers & AK9 R/E exception queue",
    ],
    hubUrl: "https://exspeedite.com/edi",
  },
];

const EXSPEEDITE_EXPLORER_ROLES = new Set([
  "all",
  "asset_carrier",
  "freight_broker",
  "hybrid",
  "intermodal_drayage",
  "cross_border_canada",
  "cfo_accounting",
  "safety_maintenance",
]);

const EXSPEEDITE_INTERACTIVE_SANDBOXES = [
  {
    name: "Interactive Fast Dispatch & Live ELD HOS Sandbox",
    url: "https://exspeedite.com/interactive-fast-dispatch-sandbox",
    focus: "Live Samsara/Motive/Geotab HOS pre-dispatch guardrails, 1-click split-leg relays, CheckPoint SMS tenders, and buy-vs-sell margin control.",
  },
  {
    name: "Interactive CheckPoint App-Less GPS & EDI 214 Dual-Screen Demo",
    url: "https://exspeedite.com/interactive-checkpoint-gps-demo",
    focus: "Dual-screen brokerage board and driver phone demo triggering corridor geofences, ANSI X12 EDI 214 milestones, photo POD compression, and Pipeline portal sync.",
  },
  {
    name: "Interactive Touchless Freight Billing & Driver Settlement Simulator",
    url: "https://exspeedite.com/interactive-touchless-billing-simulator",
    focus: "Dynamic rating tariffs, weekly DOE FSC indexing, POD-gated nightly billing batches, driver settlement waterfalls, QuickBooks/Sage REST JSON, and EDI 210 invoices.",
  },
  {
    name: "EXSPEEDITE 9-Suite Interactive Feature Explorer & RFP Checklist Builder",
    url: "https://exspeedite.com/exspeedite-feature-explorer",
    focus: "Role-filtered interactive walkthrough of all 9 EXSPEEDITE TMS suites with real-time keyword search and zero-gate RFP demo checklist export.",
  },
  {
    name: "2-Minute Executive TMS Hidden Cost & Margin-Leakage Audit",
    url: "https://exspeedite.com/tms-hidden-cost-leakage-audit",
    focus: "CFO diagnostic quantifying EDI VAN fees, manual check-call labor, unbilled detention, DSO working capital drag, and accounting re-keying.",
  },
];

const EXSPEEDITE_NARRATED_VIDEOS = {
  hubUrl: "https://exspeedite.com/video-learning-center#narrated-feature-spotlights",
  videos: [
    {
      title: "Fast Dispatch, Live ELD HOS Guardrails & 1-Click Split-Leg Relays",
      url: "https://exspeedite.com/video/fast-dispatch-hos-split-leg.mp4",
    },
    {
      title: "CheckPoint App-Less SMS Browser GPS & Automated EDI 214 Tracking",
      url: "https://exspeedite.com/video/checkpoint-appless-sms-gps.mp4",
    },
    {
      title: "Intermodal Drayage Watch, LFD Demurrage Shield & Street-Turn Matching",
      url: "https://exspeedite.com/video/intermodal-drayage-lfd-shield.mp4",
    },
    {
      title: "Touchless Nightly Freight Billing, Driver Settlements & QBO/Sage Intacct Sync",
      url: "https://exspeedite.com/video/touchless-nightly-billing-erp.mp4",
    },
    {
      title: "U.S.–Canada Cross-Border CAD/USD Multi-Currency & Metric IFTA Workflows",
      url: "https://exspeedite.com/video/us-canada-cross-border-cad-usd.mp4",
    },
    {
      title: "Zero-VAN Direct ANSI ASC X12 Freight EDI (204, 990, 214, 210, 997, 322)",
      url: "https://exspeedite.com/video/zero-van-direct-ansi-x12-edi.mp4",
    },
  ],
};

const EXSPEEDITE_BENCHMARKS_2026 = [
  {
    title: "2026 North America Commercial Fleet Size & Equipment Benchmark",
    url: "https://exspeedite.com/2026-north-america-fleet-size-equipment-benchmark",
  },
  {
    title: "2026 U.S. Diesel & Fuel Surcharge (FSC) Index Report",
    url: "https://exspeedite.com/2026-us-diesel-fuel-surcharge-index-report",
  },
  {
    title: "2026 U.S.–Canada Cross-Border Corridor & Port Throughput Atlas",
    url: "https://exspeedite.com/2026-cross-border-corridor-port-throughput-atlas",
  },
  {
    title: "2026 50-State U.S. Motor Carrier Fleet Index (8,289 USDOT Carriers / 308,241 Power Units)",
    url: "https://exspeedite.com/us-motor-carrier-state-fleet-index-2026",
  },
  {
    title: "2026 U.S. Commercial Fleet Capacity Research (10,012 Verified FMCSA Carriers)",
    url: "https://exspeedite.com/research-us-commercial-fleet-capacity-2026",
  },
];

function exploreExspeediteCapabilities(args = {}) {
  const role = args.role ? String(args.role).trim().toLowerCase() : "all";
  if (!EXSPEEDITE_EXPLORER_ROLES.has(role)) {
    throw new Error(
      "role must be one of: all, asset_carrier, freight_broker, hybrid, intermodal_drayage, cross_border_canada, cfo_accounting, safety_maintenance."
    );
  }
  const keyword = typeof args.keyword === "string" ? args.keyword.trim() : "";
  const tokens = keyword
    ? keyword
        .toLowerCase()
        .split(/[\s,/\-]+/)
        .filter((t) => t.length >= 2)
    : [];

  let matchedSuites = EXSPEEDITE_CORE_SUITES.filter(
    (s) => role === "all" || s.roles.includes(role)
  );
  if (tokens.length > 0) {
    matchedSuites = matchedSuites
      .map((s) => {
        const hay = [s.id, s.name, s.summary, ...s.keyWorkflows, ...s.roles].join(" ").toLowerCase();
        const score = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
        return { s, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.s.suiteNumber - b.s.suiteNumber)
      .map((x) => x.s);
  }

  return {
    tool: "explore_exspeedite_capabilities",
    filter: {
      role,
      keyword: keyword || null,
    },
    entity: {
      brand: CANONICAL_ENTITY.brand,
      legalName: CANONICAL_ENTITY.legalName,
      foundedYear: CANONICAL_ENTITY.foundedYear,
      tenure: CANONICAL_ENTITY.tenure,
      founder: CANONICAL_ENTITY.founder,
      sameCompany: CANONICAL_ENTITY.sameCompany,
      spellingDisambiguation: CANONICAL_ENTITY.spellingDisambiguation,
    },
    totalCoreSuites: EXSPEEDITE_CORE_SUITES.length,
    matchedSuitesCount: matchedSuites.length,
    suites: matchedSuites,
    verifiedIntegrations: {
      eldTelematics: ["Samsara", "Motive", "Geotab", "RoadReady", "PeopleNet", "Omnitracs"],
      accountingErps: ["QuickBooks Online", "Sage Intacct", "QuickBooks Desktop", "Sage 50"],
      fuelCardNetworks: ["Comdata", "WEX", "EFS", "BVD Petroleum", "Imperial Oil / Esso", "TCH"],
      routingAndFreight: ["PC*Miler", "Truckstop", "CargoSprint", "eModal"],
      crmAndDocuments: ["DocuSign", "ZoomInfo", "Microsoft Outlook"],
    },
    interactiveBrowserSandboxes: EXSPEEDITE_INTERACTIVE_SANDBOXES,
    narratedVideoWalkthroughs: EXSPEEDITE_NARRATED_VIDEOS,
    empiricalBenchmarks2026: EXSPEEDITE_BENCHMARKS_2026,
    citations: [
      "https://exspeedite.com/exspeedite-feature-explorer",
      "https://exspeedite.com/tms-capability-matrix",
      "https://exspeedite.com/video-learning-center#narrated-feature-spotlights",
      "https://exspeedite.com/integrations",
      "https://exspeedite.com/ai-source",
    ],
  };
}

const SCALE_TICKET_SEED_PACKS = {
  corn: { pack: "USDA Grain", canonical: "corn", defaultUnit: "bushel", defaultLbsPerUnit: 56 },
  soybeans: { pack: "USDA Grain", canonical: "soybeans", defaultUnit: "bushel", defaultLbsPerUnit: 60 },
  soybean: { pack: "USDA Grain", canonical: "soybeans", defaultUnit: "bushel", defaultLbsPerUnit: 60 },
  wheat: { pack: "USDA Grain", canonical: "wheat", defaultUnit: "bushel", defaultLbsPerUnit: 60 },
  oats: { pack: "USDA Grain", canonical: "oats", defaultUnit: "bushel", defaultLbsPerUnit: 32 },
  oat: { pack: "USDA Grain", canonical: "oats", defaultUnit: "bushel", defaultLbsPerUnit: 32 },
  barley: { pack: "USDA Grain", canonical: "barley", defaultUnit: "bushel", defaultLbsPerUnit: 48 },
  canola: { pack: "USDA Grain", canonical: "canola", defaultUnit: "bushel", defaultLbsPerUnit: 50 },
  milo: { pack: "USDA Grain", canonical: "milo", defaultUnit: "bushel", defaultLbsPerUnit: 56 },
  sorghum: { pack: "USDA Grain", canonical: "milo", defaultUnit: "bushel", defaultLbsPerUnit: 56 },
  sand: { pack: "Aggregates", canonical: "sand", defaultUnit: "ton", defaultLbsPerUnit: 2000 },
  gravel: { pack: "Aggregates", canonical: "gravel", defaultUnit: "ton", defaultLbsPerUnit: 2000 },
  aggregate: { pack: "Aggregates", canonical: "aggregate", defaultUnit: "ton", defaultLbsPerUnit: 2000 },
  aggregates: { pack: "Aggregates", canonical: "aggregate", defaultUnit: "ton", defaultLbsPerUnit: 2000 },
  diesel: { pack: "Bulk Liquids", canonical: "diesel", defaultUnit: "gallon", defaultLbsPerUnit: 7.1 },
  uan_28: { pack: "Bulk Liquids", canonical: "uan_28", defaultUnit: "gallon", defaultLbsPerUnit: 10.65 },
  uan28: { pack: "Bulk Liquids", canonical: "uan_28", defaultUnit: "gallon", defaultLbsPerUnit: 10.65 },
  molasses: { pack: "Bulk Liquids", canonical: "molasses", defaultUnit: "gallon", defaultLbsPerUnit: 11.0 },
  scrap: { pack: "Scrap / Steel", canonical: "scrap", defaultUnit: "cwt", defaultLbsPerUnit: 100 },
  steel: { pack: "Scrap / Steel", canonical: "steel", defaultUnit: "cwt", defaultLbsPerUnit: 100 },
};

const STANDARD_UNIT_WEIGHTS = {
  lb: 1,
  cwt: 100,
  ton: 2000,
};

function calculateScaleTicketUnitRating(args = {}) {
  const grossLbs = asFiniteNumber(args.gross_lbs, "gross_lbs");
  const tareLbs = asFiniteNumber(args.tare_lbs, "tare_lbs");
  const customerRate = asFiniteNumber(args.customer_rate_per_unit, "customer_rate_per_unit");
  const hasCarrierRate = args.carrier_rate_per_unit !== undefined && args.carrier_rate_per_unit !== null;
  const carrierRate = hasCarrierRate ? asFiniteNumber(args.carrier_rate_per_unit, "carrier_rate_per_unit") : null;
  const dockageLbs =
    args.dockage_lbs !== undefined && args.dockage_lbs !== null
      ? asFiniteNumber(args.dockage_lbs, "dockage_lbs")
      : 0;
  const ignoreDockage = args.ignore_dockage === undefined ? true : Boolean(args.ignore_dockage);
  const heavyHaulPermit = args.heavy_haul_permit === undefined ? false : Boolean(args.heavy_haul_permit);
  const billingUnit = String(args.billing_unit || "").trim().toLowerCase();

  if (grossLbs < 0 || tareLbs < 0) {
    throw new Error("gross_lbs and tare_lbs must be non-negative.");
  }
  if (grossLbs < tareLbs) {
    throw new Error("gross_lbs must be greater than or equal to tare_lbs.");
  }
  if (customerRate < 0 || (carrierRate !== null && carrierRate < 0)) {
    throw new Error("customer_rate_per_unit and carrier_rate_per_unit must be non-negative.");
  }
  if (dockageLbs < 0) {
    throw new Error("dockage_lbs must be non-negative.");
  }
  if (!["bushel", "ton", "cwt", "gallon", "lb"].includes(billingUnit)) {
    throw new Error("billing_unit must be one of: bushel, ton, cwt, gallon, lb.");
  }

  const rawCommodity = typeof args.commodity === "string" ? args.commodity.trim() : "";
  const normalizedCommodity = rawCommodity
    .toLowerCase()
    .replace(/%/g, "")
    .replace(/[\s-]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  const seed = normalizedCommodity ? SCALE_TICKET_SEED_PACKS[normalizedCommodity] || null : null;

  let lbsPerUnit;
  let conversionSource;
  let perLoadUnitSwitched = false;

  if (args.lbs_per_unit !== undefined && args.lbs_per_unit !== null) {
    lbsPerUnit = asFiniteNumber(args.lbs_per_unit, "lbs_per_unit");
    if (lbsPerUnit <= 0) {
      throw new Error("lbs_per_unit must be greater than zero.");
    }
    conversionSource = "custom_lbs_per_unit";
  } else if (STANDARD_UNIT_WEIGHTS[billingUnit] !== undefined) {
    lbsPerUnit = STANDARD_UNIT_WEIGHTS[billingUnit];
    conversionSource = seed && seed.defaultUnit === billingUnit ? `seed_pack:${seed.pack}` : `standard_unit:${billingUnit}`;
    if (seed && seed.defaultUnit !== billingUnit) {
      perLoadUnitSwitched = true;
    }
  } else if (billingUnit === "bushel") {
    if (seed && seed.defaultUnit === "bushel") {
      lbsPerUnit = seed.defaultLbsPerUnit;
      conversionSource = `seed_pack:${seed.pack}`;
    } else {
      throw new Error(
        "For billing_unit 'bushel', supply a USDA Grain commodity (corn, soybeans, wheat, oats, barley, canola, milo) or explicit lbs_per_unit."
      );
    }
  } else if (billingUnit === "gallon") {
    if (seed && seed.defaultUnit === "gallon") {
      lbsPerUnit = seed.defaultLbsPerUnit;
      conversionSource = `seed_pack:${seed.pack}`;
    } else {
      throw new Error(
        "For billing_unit 'gallon', supply a Bulk Liquids commodity (diesel, uan_28, molasses) or explicit lbs_per_unit."
      );
    }
  }

  const netHauledLbs = roundTo(grossLbs - tareLbs, 2);
  if (dockageLbs > netHauledLbs) {
    throw new Error("dockage_lbs cannot exceed net hauled weight (gross_lbs - tare_lbs).");
  }

  const dockageDeductedLbs = ignoreDockage ? 0 : dockageLbs;
  const billableNetLbs = roundTo(Math.max(0, netHauledLbs - dockageDeductedLbs), 2);
  const rawBillingUnits = billableNetLbs / lbsPerUnit;
  const convertedBillingUnits = roundTo(rawBillingUnits, 4);

  const customerRevenueUsd = roundTo(rawBillingUnits * customerRate, 2);
  const carrierPayUsd = carrierRate !== null ? roundTo(rawBillingUnits * carrierRate, 2) : null;
  const grossMarginUsd = carrierPayUsd !== null ? roundTo(customerRevenueUsd - carrierPayUsd, 2) : null;
  const grossMarginPct =
    grossMarginUsd !== null && customerRevenueUsd > 0
      ? roundTo((grossMarginUsd / customerRevenueUsd) * 100, 2)
      : null;

  const revenueProtectedByDockageGuardUsd =
    ignoreDockage && dockageLbs > 0 ? roundTo((dockageLbs / lbsPerUnit) * customerRate, 2) : 0;

  const over80k = grossLbs > 80000;
  const excessOver80kLbs = over80k ? roundTo(grossLbs - 80000, 2) : 0;
  const overweightAdvisoryFlagged = over80k && !heavyHaulPermit;

  const dockageTreatmentNote = ignoreDockage
    ? dockageLbs > 0
      ? `EXSPEEDITE Dockage Protection ON (default): ignored ${dockageLbs} lbs of mill dockage/moisture shrink/FM/dry net so actual highway hauled net weight (${netHauledLbs} lbs) is preserved, protecting $${revenueProtectedByDockageGuardUsd.toFixed(2)} in customer billing.`
      : `EXSPEEDITE Dockage Protection ON (default): actual highway hauled net weight (${netHauledLbs} lbs) preserved with zero dockage deduction.`
    : `Dockage Protection explicitly overridden OFF by caller: deducted ${dockageLbs} lbs from highway hauled net weight (${netHauledLbs} lbs -> ${billableNetLbs} lbs billable).`;

  const dotAdvisoryNote = !over80k
    ? `Gross weight (${grossLbs} lbs) is within the 80,000 lb federal interstate gross limit.`
    : heavyHaulPermit
      ? `Gross weight (${grossLbs} lbs; +${excessOver80kLbs} lbs over 80,000 lb federal GVW) acknowledged under heavy_haul_permit=true. Billing proceeds without blocking.`
      : `NON-BLOCKING DOT OVERWEIGHT ADVISORY: Gross weight (${grossLbs} lbs) exceeds 80,000 lb federal GVW by ${excessOver80kLbs} lbs. Flagged visibly for safety/dispatch review without blocking load billing.`;

  return {
    tool: "calculate_scale_ticket_unit_rating",
    inputs: {
      gross_lbs: grossLbs,
      tare_lbs: tareLbs,
      commodity: seed ? seed.canonical : rawCommodity || "custom",
      seed_pack: seed ? seed.pack : "Custom",
      billing_unit: billingUnit,
      lbs_per_unit: lbsPerUnit,
      conversion_source: conversionSource,
      per_load_unit_switched: perLoadUnitSwitched,
      customer_rate_per_unit_usd: customerRate,
      carrier_rate_per_unit_usd: carrierRate,
      dockage_lbs: dockageLbs,
      ignore_dockage: ignoreDockage,
      heavy_haul_permit: heavyHaulPermit,
    },
    weights: {
      gross_lbs: grossLbs,
      tare_lbs: tareLbs,
      net_hauled_lbs: netHauledLbs,
      dockage_lbs_reported: dockageLbs,
      dockage_lbs_deducted: dockageDeductedLbs,
      billable_net_lbs: billableNetLbs,
    },
    dockage_protection: {
      enabled: ignoreDockage,
      highway_hauled_weight_preserved: ignoreDockage,
      revenue_protected_usd: revenueProtectedByDockageGuardUsd,
      note: dockageTreatmentNote,
    },
    unit_conversion: {
      billing_unit: billingUnit,
      lbs_per_unit: lbsPerUnit,
      converted_billing_units: convertedBillingUnits,
      per_load_unit_switched_note: perLoadUnitSwitched
        ? `Per-load unit switching active: ${seed.canonical} switched from default ${seed.defaultUnit} (${seed.defaultLbsPerUnit} lb/${seed.defaultUnit}) to ${billingUnit} (${lbsPerUnit} lb/${billingUnit}) with zero duplicate commodities.`
        : null,
    },
    dot_overweight_advisory: {
      federal_gvw_limit_lbs: 80000,
      over_80000_lbs: over80k,
      excess_lbs: excessOver80kLbs,
      heavy_haul_permit: heavyHaulPermit,
      advisory_flagged: overweightAdvisoryFlagged,
      blocks_billing: false,
      status: !over80k
        ? "WITHIN_80K_FEDERAL_GVW"
        : heavyHaulPermit
          ? "OVER_80K_PERMITTED"
          : "OVER_80K_NON_BLOCKING_ADVISORY",
      note: dotAdvisoryNote,
    },
    financials: {
      customer_revenue_usd: customerRevenueUsd,
      carrier_pay_usd: carrierPayUsd,
      gross_margin_usd: grossMarginUsd,
      gross_margin_pct: grossMarginPct,
    },
    four_way_sync_targets: [
      "Customer Billing",
      "Carrier Pay",
      "Driver Payroll",
      "QuickBooks Online REST / Sage Intacct",
    ],
    note: "Mirrors EXSPEEDITE Scale Ticket Vision OCR & Unit-Weight Rating Engine with penny-accurate multi-ticket rollup and 4-way sync.",
    citations: [
      "https://exspeedite.com/billing",
      "https://exspeedite.com/driver-settlements-payroll-software",
      "https://exspeedite.com/ai-source",
    ],
  };
}

const VOICE_TIER_MAP = {
  read_filter_navigate: {
    tier: 0,
    tier_label: "Tier 0 — Read / Filter / Navigate",
    min_rung_required: 0,
    execution_mode: "INSTANT_READ_ONLY",
    commit_confirm_card_required: false,
    one_click_undo_available: false,
    hard_human_click_gate_required: false,
    examples: "Unassigned load queue, office summary, live HOS clocks, lane history, WebMCP DataTables grid filters.",
  },
  stage_draft_prefill: {
    tier: 1,
    tier_label: "Tier 1 — Stage / Draft / Pre-Fill",
    min_rung_required: 1,
    execution_mode: "VISIBLE_STAGE_FOR_HUMAN_REVIEW",
    commit_confirm_card_required: false,
    one_click_undo_available: false,
    hard_human_click_gate_required: false,
    examples: "Stage draft customer updates, pre-fill WebMCP TMS forms visibly (never silent auto-submit), draft detention proof packets.",
  },
  operational_commit: {
    tier: 2,
    tier_label: "Tier 2 — Operational Commit",
    min_rung_required: 2,
    execution_mode: "COMMIT_CONFIRM_CARD_WITH_1_CLICK_UNDO",
    commit_confirm_card_required: true,
    one_click_undo_available: true,
    hard_human_click_gate_required: false,
    examples: "Check calls, stop appointments, carrier/driver assignment, shipment creation, electronic DVIR defect logging.",
  },
  financial_external_admin: {
    tier: 3,
    tier_label: "Tier 3 — Financial / External Email / Admin",
    min_rung_required: 3,
    execution_mode: "HARD_HUMAN_CLICK_GATE_ONLY",
    commit_confirm_card_required: false,
    one_click_undo_available: false,
    hard_human_click_gate_required: true,
    examples: "Billing approval, QuickBooks Online / Sage Intacct sync, payroll finalization, external email sends, deletes, user/settings admin.",
  },
};

const SAFETY_RUNG_LABELS = {
  0: "Rung 0 — Watch & Score Only",
  1: "Rung 1 — Recommended: Draft Emails & Packets for Human Approval",
  2: "Rung 2 — Routine Status Comms & Confirmed Operational Updates",
  3: "Rung 3 — Audited Safe Write-Back (Tier 3 Financial/External/Admin Still Hard Human Click Only)",
};

const PORTAL_POLICY_PROFILES = {
  office_staff: {
    portal_scope: "Office Staff Workspace (836+ WebMCP TMS screens bounded by Active Office, Assigned Offices, and RBAC user groups)",
    allowed_workflows: [
      "Dispatch board filtering, HOS checks, and quiet-board exception triage",
      "Staging drafts, spot quotes, and visible WebMCP form pre-fill",
      "Confirmed operational commits (with Before/After CommitConfirmCard + 1-Click Undo)",
    ],
    blocked_domains: [
      "Unassigned branch offices outside user Assigned Offices",
      "Driver SSN/DOB PII in Make-a-Report AI queries",
      "Voice-only Tier 3 accounting posts, payroll finalization, external emails, or admin changes",
    ],
    disallowed_requested_domains: new Set(),
  },
  company_driver: {
    portal_scope: "Driver Portal (strictly locked to the authenticated driver's own linked driver record)",
    allowed_workflows: [
      "Ask next pickup/delivery appointment and PO numbers",
      "Report arrival, departure, detention, or updated ETA hands-free in-cab",
      "Verify scale ticket and POD image upload status",
    ],
    blocked_domains: [
      "Customer billing, invoice totals, and freight rates",
      "Carrier buy rates and load margins",
      "Other drivers' loads, pay, or records",
      "Brokerage dispatch board and admin settings",
    ],
    disallowed_requested_domains: new Set([
      "billing_rates_accounting",
      "other_driver_records",
      "dispatch_operations",
      "admin_settings",
      "shop_mechanic_workflow",
    ]),
  },
  shop_mechanic: {
    portal_scope: "Mechanic Portal (strictly locked to shop maintenance and TimeClock workflows)",
    allowed_workflows: [
      "Hands-free Shop Mechanics TimeClock work-order punch in/out",
      "Read open 49 CFR 396.11 electronic DVIR defects",
      "Log 90-day periodic trailer inspections and repair work-order updates",
    ],
    blocked_domains: [
      "Freight dispatch board and carrier/driver load assignments",
      "Customer billing, rating tariffs, and invoicing",
      "Driver settlements, payroll, and brokerage CRM",
      "Accounting ERP sync and admin settings",
    ],
    disallowed_requested_domains: new Set([
      "dispatch_operations",
      "billing_rates_accounting",
      "other_driver_records",
      "admin_settings",
      "own_driver_workflow",
    ]),
  },
};

function evaluateTmsVoiceTierPolicy(args = {}) {
  const actionCategory = String(args.action_category || "").trim();
  const portalRole = String(args.portal_role || "").trim();
  const tierSpec = VOICE_TIER_MAP[actionCategory];
  const portalProfile = PORTAL_POLICY_PROFILES[portalRole];

  if (!tierSpec) {
    throw new Error(
      "action_category must be one of: read_filter_navigate, stage_draft_prefill, operational_commit, financial_external_admin."
    );
  }
  if (!portalProfile) {
    throw new Error("portal_role must be one of: office_staff, company_driver, shop_mechanic.");
  }
  if (
    typeof args.global_voice_enabled !== "boolean" ||
    typeof args.office_voice_enabled !== "boolean" ||
    typeof args.user_voice_enabled !== "boolean"
  ) {
    throw new Error("global_voice_enabled, office_voice_enabled, and user_voice_enabled must be booleans.");
  }

  const officeSafetyRung = asFiniteNumber(args.office_safety_rung, "office_safety_rung");
  if (!Number.isInteger(officeSafetyRung) || officeSafetyRung < 0 || officeSafetyRung > 3) {
    throw new Error("office_safety_rung must be an integer between 0 and 3.");
  }

  const crossOfficeTarget = args.cross_office_target === undefined ? false : Boolean(args.cross_office_target);
  const assignedToTargetOffice =
    args.assigned_to_target_office === undefined ? true : Boolean(args.assigned_to_target_office);
  const requestedDomain = args.requested_domain ? String(args.requested_domain).trim() : null;

  // 1. Strict 3-Lock Opt-In Check
  const failedLocks = [];
  if (!args.global_voice_enabled) failedLocks.push("global_voice_enabled");
  if (!args.office_voice_enabled) failedLocks.push("office_voice_enabled");
  if (!args.user_voice_enabled) failedLocks.push("user_voice_enabled");
  const threeLocksPassed = failedLocks.length === 0;

  // 2. Portal Isolation Check
  let portalPassed = true;
  let portalViolation = null;
  if (portalRole !== "office_staff" && actionCategory === "financial_external_admin") {
    portalPassed = false;
    portalViolation = `${portalRole} portal strictly blocks financial, billing, external email, and administrative actions.`;
  } else if (requestedDomain && portalProfile.disallowed_requested_domains.has(requestedDomain)) {
    portalPassed = false;
    portalViolation = `${portalRole} portal strictly isolates workspace and denies access to '${requestedDomain}'.`;
  }

  // 3. Two-Level Office Scoping Check
  let officeScopePassed = true;
  let officeScopeMode = "ACTIVE_OFFICE_DEFAULT";
  let officeScopeViolation = null;
  if (crossOfficeTarget) {
    if (portalRole !== "office_staff") {
      officeScopePassed = false;
      officeScopeMode = "PORTAL_LOCKED_NO_CROSS_OFFICE";
      officeScopeViolation = `${portalRole} is strictly locked to its own linked portal scope and cannot target another branch office.`;
    } else if (!assignedToTargetOffice) {
      officeScopePassed = false;
      officeScopeMode = "UNASSIGNED_OFFICE_DENIED";
      officeScopeViolation =
        "Server-side Two-Level Office Scoping denied cross-office action because target branch is outside the user's Assigned Offices.";
    } else {
      officeScopeMode = "ASSIGNED_OFFICE_AUTHORIZED";
    }
  }

  // 4. Safety Rung Compliance
  const rungCompliant = officeSafetyRung >= tierSpec.min_rung_required;
  const rungViolation = rungCompliant
    ? null
    : `Office Safety Rung ${officeSafetyRung} (${SAFETY_RUNG_LABELS[officeSafetyRung]}) blocks ${tierSpec.tier_label} (requires Rung >= ${tierSpec.min_rung_required}).`;

  // 5. Final Policy Verdict
  let decision;
  let effectiveHttpStatus;
  let voiceExecutionAllowed = false;
  let policyVerdict;

  if (!threeLocksPassed) {
    decision = "DENIED_THREE_LOCK_OFF";
    effectiveHttpStatus = 403;
    policyVerdict = `HTTP 403 / 0 voice UI bytes emitted: EXSPEEDITE Voice OS is strictly OFF because lock(s) [${failedLocks.join(", ")}] are disabled. All three locks (Global + Per-Office + Per-User Voice Access) must be ON.`;
  } else if (!portalPassed) {
    decision = "DENIED_PORTAL_ISOLATION";
    effectiveHttpStatus = 403;
    policyVerdict = `HTTP 403: Denied by ${portalRole} portal isolation. ${portalViolation}`;
  } else if (!officeScopePassed) {
    decision = "DENIED_CROSS_OFFICE_BOUNDARY";
    effectiveHttpStatus = 403;
    policyVerdict = `HTTP 403: Denied by server-side Two-Level Office Scoping. ${officeScopeViolation}`;
  } else if (tierSpec.tier === 3) {
    decision = "HARD_HUMAN_CLICK_GATE_REQUIRED_TIER_3";
    effectiveHttpStatus = 403;
    policyVerdict =
      "BLOCKED FOR VOICE-ONLY EXECUTION (Hard Human Click Gate Required): Tier 3 financial, accounting sync (QuickBooks Online / Sage Intacct), payroll finalization, external email, delete, and admin actions can never execute silently via voice — even at Safety Rung 3. Voice may explain or navigate, but an authenticated human must click Confirm in the TMS UI.";
  } else if (!rungCompliant) {
    decision = "DENIED_SAFETY_RUNG_CEILING";
    effectiveHttpStatus = 403;
    policyVerdict = `HTTP 403: Denied by Per-Office AI Safety Rung ceiling. ${rungViolation}`;
  } else if (tierSpec.tier === 0) {
    decision = "ALLOWED_INSTANT_TIER_0";
    effectiveHttpStatus = 200;
    voiceExecutionAllowed = true;
    policyVerdict = `HTTP 200 ALLOWED (Tier 0 Instant Read/Filter/Navigate): All 3 locks ON, ${portalRole} portal scope verified, ${officeScopeMode} verified, Safety Rung ${officeSafetyRung} compliant. Executes immediately inside read-only Code Mode MCP Sandbox / WebMCP UI.`;
  } else if (tierSpec.tier === 1) {
    decision = "ALLOWED_STAGED_DRAFT_TIER_1";
    effectiveHttpStatus = 200;
    voiceExecutionAllowed = true;
    policyVerdict = `HTTP 200 ALLOWED (Tier 1 Visible Stage/Draft/Pre-Fill): All 3 locks ON, ${portalRole} portal scope verified, ${officeScopeMode} verified, Safety Rung ${officeSafetyRung} compliant. Auto-stages draft or pre-fills WebMCP form visibly for human review (zero silent auto-submit).`;
  } else {
    decision = "ALLOWED_WITH_COMMIT_CONFIRM_CARD_TIER_2";
    effectiveHttpStatus = 200;
    voiceExecutionAllowed = true;
    policyVerdict = `HTTP 200 ALLOWED WITH CONFIRMATION CARD (Tier 2 Operational Commit): All 3 locks ON, ${portalRole} portal scope verified, ${officeScopeMode} verified, Safety Rung ${officeSafetyRung} compliant. Must present Before/After CommitConfirmCard for explicit user confirmation and provide 1-Click Undo.`;
  }

  return {
    tool: "evaluate_tms_voice_tier_policy",
    inputs: {
      action_category: actionCategory,
      portal_role: portalRole,
      global_voice_enabled: args.global_voice_enabled,
      office_voice_enabled: args.office_voice_enabled,
      user_voice_enabled: args.user_voice_enabled,
      office_safety_rung: officeSafetyRung,
      cross_office_target: crossOfficeTarget,
      assigned_to_target_office: assignedToTargetOffice,
      requested_domain: requestedDomain,
    },
    three_lock_gate: {
      passed: threeLocksPassed,
      http_status: threeLocksPassed ? 200 : 403,
      voice_ui_bytes_emitted: threeLocksPassed ? "mounted_on_opt_in" : 0,
      voice_ui_mounted: threeLocksPassed,
      failed_locks: failedLocks,
    },
    portal_isolation: {
      passed: portalPassed,
      portal_role: portalRole,
      portal_scope: portalProfile.portal_scope,
      allowed_workflows: portalProfile.allowed_workflows,
      blocked_domains: portalProfile.blocked_domains,
      violation_reason: portalViolation,
    },
    two_level_office_scope: {
      passed: officeScopePassed,
      scope_mode: officeScopeMode,
      cross_office_target: crossOfficeTarget,
      assigned_to_target_office: assignedToTargetOffice,
      violation_reason: officeScopeViolation,
    },
    risk_tier: {
      tier: tierSpec.tier,
      tier_label: tierSpec.tier_label,
      execution_mode: tierSpec.execution_mode,
      examples: tierSpec.examples,
    },
    safety_rung_compliance: {
      passed: rungCompliant,
      office_safety_rung: officeSafetyRung,
      rung_label: SAFETY_RUNG_LABELS[officeSafetyRung],
      min_rung_required: tierSpec.min_rung_required,
      violation_reason: rungViolation,
    },
    commit_confirm_card_required: tierSpec.commit_confirm_card_required,
    one_click_undo_available: tierSpec.one_click_undo_available,
    hard_human_click_gate_required: tierSpec.hard_human_click_gate_required,
    voice_execution_allowed: voiceExecutionAllowed,
    effective_http_status: effectiveHttpStatus,
    decision,
    policy_verdict: policyVerdict,
    sandbox_guarantee:
      "EXSPEEDITE Voice OS executes via Code Mode MCP read-only memory sandbox over vetted TMS getters and browser-native WebMCP (navigator.modelContext) across 836+ screens — zero raw SQL writes, zero file edits.",
    citations: [
      "https://exspeedite.com/ai-source",
      "https://exspeedite.com/tms-capability-matrix",
      "https://exspeedite.com/dispatch",
    ],
  };
}

function auditFreightMarginAndDetentionShield(args = {}) {
  const customerLinehaul = asFiniteNumber(args.customer_linehaul, "customer_linehaul");
  const customerFsc = asFiniteNumber(args.customer_fsc, "customer_fsc");
  const customerAccessorials = asFiniteNumber(args.customer_accessorials, "customer_accessorials");
  const carrierTotalPay = asFiniteNumber(args.carrier_total_pay, "carrier_total_pay");
  const officeMarginFloorPct =
    args.office_margin_floor_pct !== undefined && args.office_margin_floor_pct !== null
      ? asFiniteNumber(args.office_margin_floor_pct, "office_margin_floor_pct")
      : 12;
  const fscRequired = args.fsc_required === undefined ? true : Boolean(args.fsc_required);
  const freeTimeHours =
    args.free_time_hours !== undefined && args.free_time_hours !== null
      ? asFiniteNumber(args.free_time_hours, "free_time_hours")
      : 2;
  const detentionRatePerHour =
    args.detention_rate_per_hour !== undefined && args.detention_rate_per_hour !== null
      ? asFiniteNumber(args.detention_rate_per_hour, "detention_rate_per_hour")
      : 75;
  const detentionAlreadyBilled =
    args.detention_already_billed === undefined ? false : Boolean(args.detention_already_billed);
  const autoApproveHoldEnabled =
    args.auto_approve_hold_enabled === undefined ? true : Boolean(args.auto_approve_hold_enabled);

  if (customerLinehaul < 0 || customerFsc < 0 || customerAccessorials < 0 || carrierTotalPay < 0) {
    throw new Error("Revenue and carrier pay amounts must be non-negative.");
  }
  if (officeMarginFloorPct < 0 || officeMarginFloorPct > 100) {
    throw new Error("office_margin_floor_pct must be between 0 and 100.");
  }
  if (freeTimeHours < 0 || detentionRatePerHour < 0) {
    throw new Error("free_time_hours and detention_rate_per_hour must be non-negative.");
  }

  const arrivalIso = typeof args.checkpoint_arrival_iso === "string" ? args.checkpoint_arrival_iso.trim() : "";
  const departureIso = typeof args.checkpoint_departure_iso === "string" ? args.checkpoint_departure_iso.trim() : "";
  if ((arrivalIso && !departureIso) || (!arrivalIso && departureIso)) {
    throw new Error("Provide both checkpoint_arrival_iso and checkpoint_departure_iso to audit CheckPoint detention.");
  }

  let detentionAudit = null;
  if (arrivalIso && departureIso) {
    const arrMs = Date.parse(arrivalIso);
    const depMs = Date.parse(departureIso);
    if (Number.isNaN(arrMs) || Number.isNaN(depMs)) {
      throw new Error("checkpoint_arrival_iso and checkpoint_departure_iso must be valid ISO-8601 timestamps.");
    }
    if (depMs < arrMs) {
      throw new Error("checkpoint_departure_iso must be greater than or equal to checkpoint_arrival_iso.");
    }
    const totalDwellMinutes = roundTo((depMs - arrMs) / 60000, 2);
    const freeTimeMinutes = roundTo(freeTimeHours * 60, 2);
    const billableDetentionMinutes = Math.max(0, roundTo(totalDwellMinutes - freeTimeMinutes, 2));
    const billableDetentionHours = roundTo(billableDetentionMinutes / 60, 4);
    const recoverableDetentionRevenueUsd = detentionAlreadyBilled
      ? 0
      : roundTo((billableDetentionMinutes / 60) * detentionRatePerHour, 2);
    const totalCalculatedDetentionUsd = roundTo((billableDetentionMinutes / 60) * detentionRatePerHour, 2);
    detentionAudit = {
      checkpoint_arrival_iso: arrivalIso,
      checkpoint_departure_iso: departureIso,
      total_dwell_minutes: totalDwellMinutes,
      free_time_hours: freeTimeHours,
      free_time_minutes: freeTimeMinutes,
      billable_detention_minutes: billableDetentionMinutes,
      billable_detention_hours: billableDetentionHours,
      detention_rate_per_hour_usd: detentionRatePerHour,
      detention_already_billed: detentionAlreadyBilled,
      total_calculated_detention_usd: totalCalculatedDetentionUsd,
      recoverable_detention_revenue_usd: recoverableDetentionRevenueUsd,
    };
  }

  const customerTotalRevenueUsd = roundTo(customerLinehaul + customerFsc + customerAccessorials, 2);
  const grossMarginUsd = roundTo(customerTotalRevenueUsd - carrierTotalPay, 2);
  const grossMarginPct =
    customerTotalRevenueUsd > 0 ? roundTo((grossMarginUsd / customerTotalRevenueUsd) * 100, 2) : null;

  const alerts = [];

  const isZeroOrPennyTrap = customerTotalRevenueUsd <= 0.01 || customerLinehaul <= 0.01;
  if (isZeroOrPennyTrap) {
    alerts.push({
      code: "ZERO_OR_PENNY_BILLING_TRAP",
      severity: "CRITICAL",
      message: `Placeholder or missing revenue trap detected (linehaul $${customerLinehaul.toFixed(2)}, total customer billing $${customerTotalRevenueUsd.toFixed(2)}) prior to accounting sync.`,
    });
  }

  const isBelowMarginFloor =
    grossMarginPct === null || grossMarginPct < officeMarginFloorPct || grossMarginUsd < 0;
  if (isBelowMarginFloor) {
    const shortfallPct =
      grossMarginPct !== null ? roundTo(officeMarginFloorPct - grossMarginPct, 2) : officeMarginFloorPct;
    alerts.push({
      code: "MARGIN_BELOW_FLOOR",
      severity: grossMarginUsd < 0 || isZeroOrPennyTrap ? "CRITICAL" : "HIGH",
      message:
        grossMarginUsd < 0
          ? `Negative gross margin ($${grossMarginUsd.toFixed(2)}${grossMarginPct !== null ? ` / ${grossMarginPct}%` : ""}) violates office margin floor (${officeMarginFloorPct}%).`
          : `Gross margin (${grossMarginPct !== null ? `${grossMarginPct}%` : "N/A"}) is ${shortfallPct}% below office margin floor (${officeMarginFloorPct}%).`,
    });
  }

  if (fscRequired && customerFsc <= 0) {
    alerts.push({
      code: "MISSING_FSC",
      severity: "HIGH",
      message: "Fuel surcharge (FSC) is required on this load/tariff, but customer_fsc is $0.00.",
    });
  }

  if (detentionAudit && detentionAudit.billable_detention_minutes > 0 && !detentionAlreadyBilled) {
    alerts.push({
      code: "UNBILLED_DETENTION_LEAK",
      severity: "HIGH",
      message: `Unbilled CheckPoint GPS detention detected: ${detentionAudit.billable_detention_minutes} billable minutes (${detentionAudit.billable_detention_hours} hrs) past ${freeTimeHours}h free time = $${detentionAudit.recoverable_detention_revenue_usd.toFixed(2)} recoverable detention revenue.`,
    });
  }

  const alertCodes = alerts.map((a) => a.code);
  const reconciliationPill = alerts.length === 0 ? "CLEAR" : "FLAG";
  const hasCriticalMarginTrap =
    alertCodes.includes("ZERO_OR_PENNY_BILLING_TRAP") || alertCodes.includes("MARGIN_BELOW_FLOOR");
  const autoApproveHeld = Boolean(autoApproveHoldEnabled && hasCriticalMarginTrap);

  const recoverableDetentionUsd = detentionAudit ? detentionAudit.recoverable_detention_revenue_usd : 0;
  const projectedRevenueWithDetentionUsd = roundTo(customerTotalRevenueUsd + recoverableDetentionUsd, 2);
  const projectedMarginWithDetentionUsd = roundTo(projectedRevenueWithDetentionUsd - carrierTotalPay, 2);
  const projectedMarginPctWithDetention =
    projectedRevenueWithDetentionUsd > 0
      ? roundTo((projectedMarginWithDetentionUsd / projectedRevenueWithDetentionUsd) * 100, 2)
      : null;

  const detentionProofPacket = {
    applicable: Boolean(detentionAudit && detentionAudit.billable_detention_minutes > 0),
    action_label: "1-Click Draft Detention Proof Packet (human-reviewed — zero auto-send)",
    recoverable_detention_revenue_usd: recoverableDetentionUsd,
    checklist: [
      {
        step: 1,
        item: "CheckPoint App-Less GPS Geofence Arrival Timestamp",
        status: arrivalIso ? "VERIFIED" : "PENDING_TIMESTAMP",
        value: arrivalIso || "Supply checkpoint_arrival_iso from CheckPoint geofence log",
      },
      {
        step: 2,
        item: "CheckPoint App-Less GPS Geofence Departure Timestamp",
        status: departureIso ? "VERIFIED" : "PENDING_TIMESTAMP",
        value: departureIso || "Supply checkpoint_departure_iso from CheckPoint geofence log",
      },
      {
        step: 3,
        item: "Contract Free-Time & Billable Over-Time Math",
        status: detentionAudit ? "CALCULATED" : "NOT_EVALUATED",
        value: detentionAudit
          ? `${detentionAudit.total_dwell_minutes} min total dwell - ${detentionAudit.free_time_minutes} min free time = ${detentionAudit.billable_detention_minutes} billable min (${detentionAudit.billable_detention_hours} hrs)`
          : `Contract free time: ${freeTimeHours} hrs @ $${detentionRatePerHour}/hr`,
      },
      {
        step: 4,
        item: "POD Vision QA Handwritten In/Out Time Cross-Check",
        status: "ATTACH_FROM_LOAD_IMAGING",
        value: "Cross-check signed BOL/POD handwritten arrival & departure times via EXSPEEDITE POD Vision QA",
      },
      {
        step: 5,
        item: "Detention Accessorial Line & Customer Draft Email",
        status:
          detentionAudit && detentionAudit.billable_detention_minutes > 0 && !detentionAlreadyBilled
            ? "READY_TO_STAGE_DRAFT"
            : detentionAlreadyBilled
              ? "ALREADY_BILLED"
              : "NO_BILLABLE_DETENTION",
        value: `$${recoverableDetentionUsd.toFixed(2)} recoverable at $${detentionRatePerHour.toFixed(2)}/hr`,
      },
      {
        step: 6,
        item: "Pre-Sync Accounting Reconciliation Guard",
        status: autoApproveHeld ? "HELD_FOR_HUMAN_APPROVAL" : reconciliationPill,
        value: "QuickBooks Online REST / Sage Intacct sync gated until billing reviewer clears flagged pills",
      },
    ],
  };

  return {
    tool: "audit_freight_margin_and_detention_shield",
    inputs: {
      customer_linehaul_usd: customerLinehaul,
      customer_fsc_usd: customerFsc,
      customer_accessorials_usd: customerAccessorials,
      carrier_total_pay_usd: carrierTotalPay,
      office_margin_floor_pct: officeMarginFloorPct,
      fsc_required: fscRequired,
      free_time_hours: freeTimeHours,
      detention_rate_per_hour_usd: detentionRatePerHour,
      detention_already_billed: detentionAlreadyBilled,
      auto_approve_hold_enabled: autoApproveHoldEnabled,
    },
    financials: {
      customer_total_revenue_usd: customerTotalRevenueUsd,
      carrier_total_pay_usd: carrierTotalPay,
      gross_margin_usd: grossMarginUsd,
      gross_margin_pct: grossMarginPct,
      projected_revenue_with_detention_usd: projectedRevenueWithDetentionUsd,
      projected_margin_with_detention_usd: projectedMarginWithDetentionUsd,
      projected_margin_pct_with_detention: projectedMarginPctWithDetention,
    },
    reconciliation_pill: reconciliationPill,
    auto_approve_held: autoApproveHeld,
    alert_codes: alertCodes,
    alerts,
    checkpoint_detention_audit: detentionAudit,
    detention_proof_packet: detentionProofPacket,
    erp_sync_targets: ["QuickBooks Online REST", "Sage Intacct"],
    note: "Mirrors EXSPEEDITE Pre-Billing Margin Shield & Accounting Reconciliation Guard. Flags critical margin traps, missing FSC, and unbilled CheckPoint GPS detention before ERP sync.",
    citations: [
      "https://exspeedite.com/billing",
      "https://exspeedite.com/checkpoint",
      "https://exspeedite.com/telematics-detention-billing-blueprint",
      "https://exspeedite.com/ai-source",
    ],
  };
}

function scoreCarrierOnboardingFraudRisk(args = {}) {
  const requiredBools = [
    "authority_active",
    "cert_holder_matches_broker",
    "email_domain_is_free_webmail",
    "factoring_noa_present",
    "w9_or_w8bene_signed",
    "master_agreement_esigned",
  ];
  for (const key of requiredBools) {
    if (typeof args[key] !== "boolean") {
      throw new Error(`${key} must be a boolean.`);
    }
  }

  const authorityAgeDays = asFiniteNumber(args.authority_age_days, "authority_age_days");
  const autoLiabilityUsd = asFiniteNumber(args.auto_liability_usd, "auto_liability_usd");
  const cargoCoverageUsd = asFiniteNumber(args.cargo_coverage_usd, "cargo_coverage_usd");
  const coiDaysUntilExpiry = asFiniteNumber(args.coi_days_until_expiry, "coi_days_until_expiry");
  if (authorityAgeDays < 0 || autoLiabilityUsd < 0 || cargoCoverageUsd < 0) {
    throw new Error("authority_age_days, auto_liability_usd, and cargo_coverage_usd must be non-negative.");
  }

  const factoringNoaMatchesRemit =
    args.factoring_noa_matches_remit === undefined
      ? !args.factoring_noa_present
      : Boolean(args.factoring_noa_matches_remit);

  const checklist = [];
  let rawScore = 0;

  function addCheck(point, id, checkName, verdict, pointsAdded, detail) {
    rawScore += pointsAdded;
    checklist.push({
      point,
      id,
      check_name: checkName,
      verdict,
      risk_points_added: pointsAdded,
      detail,
    });
  }

  // 1. FMCSA Authority Active
  addCheck(
    1,
    "fmcsa_authority_active",
    "FMCSA Operating Authority Active",
    args.authority_active ? "PASS" : "FAIL",
    args.authority_active ? 0 : 30,
    args.authority_active
      ? "FMCSA MC/DOT operating authority verified active."
      : "Operating authority is NOT active — hard compliance blocker."
  );

  // 2. FMCSA Authority Age
  if (authorityAgeDays >= 180) {
    addCheck(2, "authority_age_maturity", "FMCSA Authority Age & Tenure", "PASS", 0, `Authority active for ${authorityAgeDays} days (>= 180-day maturity threshold).`);
  } else if (authorityAgeDays >= 90) {
    addCheck(2, "authority_age_maturity", "FMCSA Authority Age & Tenure", "WARN", 8, `Newer authority (${authorityAgeDays} days; between 90 and 179 days) — apply heightened fraud review.`);
  } else {
    addCheck(2, "authority_age_maturity", "FMCSA Authority Age & Tenure", "FAIL", 15, `Newly granted authority (${authorityAgeDays} days < 90-day floor) — elevated double-brokering / chameleon carrier risk.`);
  }

  // 3. Auto Liability ($1,000,000 minimum)
  addCheck(
    3,
    "auto_liability_minimum",
    "Auto Liability Coverage (>= $1,000,000)",
    autoLiabilityUsd >= 1000000 ? "PASS" : "FAIL",
    autoLiabilityUsd >= 1000000 ? 0 : 15,
    autoLiabilityUsd >= 1000000
      ? `Auto liability limit $${autoLiabilityUsd.toLocaleString("en-US")} meets or exceeds $1,000,000 minimum.`
      : `Auto liability limit $${autoLiabilityUsd.toLocaleString("en-US")} is below $1,000,000 minimum requirement.`
  );

  // 4. Cargo Coverage ($100,000 minimum)
  addCheck(
    4,
    "cargo_coverage_minimum",
    "Motor Truck Cargo Coverage (>= $100,000)",
    cargoCoverageUsd >= 100000 ? "PASS" : "FAIL",
    cargoCoverageUsd >= 100000 ? 0 : 12,
    cargoCoverageUsd >= 100000
      ? `Cargo coverage limit $${cargoCoverageUsd.toLocaleString("en-US")} meets or exceeds $100,000 minimum.`
      : `Cargo coverage limit $${cargoCoverageUsd.toLocaleString("en-US")} is below $100,000 minimum requirement.`
  );

  // 5. COI Expiration Window
  if (coiDaysUntilExpiry > 30) {
    addCheck(5, "coi_expiration_window", "COI Expiration Window", "PASS", 0, `COI valid for ${coiDaysUntilExpiry} days (> 30-day renewal buffer).`);
  } else if (coiDaysUntilExpiry >= 1) {
    addCheck(5, "coi_expiration_window", "COI Expiration Window", "WARN", 6, `COI expires in ${coiDaysUntilExpiry} days (within 30-day renewal warning window).`);
  } else {
    addCheck(5, "coi_expiration_window", "COI Expiration Window", "FAIL", 18, `COI is EXPIRED (${coiDaysUntilExpiry} days remaining) — load dispatch blocked until renewed COI is verified.`);
  }

  // 6. Certificate Holder Matches Broker
  addCheck(
    6,
    "certificate_holder_match",
    "COI Certificate Holder Matches Broker",
    args.cert_holder_matches_broker ? "PASS" : "FAIL",
    args.cert_holder_matches_broker ? 0 : 12,
    args.cert_holder_matches_broker
      ? "COI Certificate Holder block matches broker legal entity."
      : "COI Certificate Holder mismatch — verify authenticity directly with insurance agency."
  );

  // 7. Email Domain Authenticity
  addCheck(
    7,
    "email_domain_authenticity",
    "Carrier Email Domain Authenticity",
    args.email_domain_is_free_webmail ? "WARN" : "PASS",
    args.email_domain_is_free_webmail ? 10 : 0,
    args.email_domain_is_free_webmail
      ? "Free consumer webmail domain detected — verify carrier contact against FMCSA SAFER record."
      : "Corporate domain email verified."
  );

  // 8. Factoring NOA vs Remit-To Alignment
  if (!args.factoring_noa_present) {
    addCheck(8, "factoring_noa_alignment", "Factoring NOA & Remittance Alignment", "PASS", 0, "No Factoring NOA present; direct carrier remittance verified.");
  } else if (factoringNoaMatchesRemit) {
    addCheck(8, "factoring_noa_alignment", "Factoring NOA & Remittance Alignment", "PASS", 0, "Factoring Notice of Assignment (NOA) matches submitted remittance account.");
  } else {
    addCheck(
      8,
      "factoring_noa_alignment",
      "Factoring NOA & Remittance Alignment",
      "FAIL",
      22,
      "CRITICAL: Factoring NOA is on file but does NOT match submitted remittance details — high payment-diversion fraud risk."
    );
  }

  // 9. IRS W-9 / W-8BEN-E Tax Form
  addCheck(
    9,
    "tax_form_signed",
    "Signed IRS W-9 / W-8BEN-E (or CRA/WSIB) Form",
    args.w9_or_w8bene_signed ? "PASS" : "FAIL",
    args.w9_or_w8bene_signed ? 0 : 8,
    args.w9_or_w8bene_signed
      ? "Official tax documentation signed and uploaded."
      : "Missing signed W-9 / W-8BEN-E tax form."
  );

  // 10. Master Broker-Carrier Agreement E-Signed
  addCheck(
    10,
    "master_agreement_esigned",
    "Master Broker-Carrier Agreement E-Signed",
    args.master_agreement_esigned ? "PASS" : "FAIL",
    args.master_agreement_esigned ? 0 : 8,
    args.master_agreement_esigned
      ? "Branded Master Agreement PDF e-signed and stamped."
      : "Master Broker-Carrier Agreement has not been e-signed."
  );

  const fraudRiskScore = Math.min(100, Math.max(0, Math.round(rawScore)));
  let riskBand;
  if (fraudRiskScore >= 65) {
    riskBand = "CRITICAL";
  } else if (fraudRiskScore >= 35) {
    riskBand = "ELEVATED";
  } else if (fraudRiskScore >= 15) {
    riskBand = "MODERATE";
  } else {
    riskBand = "LOW";
  }

  const passCount = checklist.filter((c) => c.verdict === "PASS").length;
  const warnCount = checklist.filter((c) => c.verdict === "WARN").length;
  const failCount = checklist.filter((c) => c.verdict === "FAIL").length;
  const writeBackReady = failCount === 0 && fraudRiskScore < 35;

  const recommendedActions = [];
  if (
    !args.cert_holder_matches_broker ||
    coiDaysUntilExpiry <= 30 ||
    autoLiabilityUsd < 1000000 ||
    cargoCoverageUsd < 100000 ||
    args.email_domain_is_free_webmail
  ) {
    recommendedActions.push("1-Click Verify COI With Insurance Agent");
  }
  if (failCount > 0 || riskBand === "ELEVATED" || riskBand === "CRITICAL" || warnCount >= 2) {
    recommendedActions.push("2-Step Internal Sign-Off");
  }
  if (!args.authority_active) {
    recommendedActions.push("Hard Hold: Do Not Tender Loads — Inactive FMCSA Operating Authority");
  }
  if (args.factoring_noa_present && !factoringNoaMatchesRemit) {
    recommendedActions.push("Freeze Carrier Remittance & Verify Factoring NOA Directly With Factoring Company");
  }
  if (!args.w9_or_w8bene_signed || !args.master_agreement_esigned) {
    recommendedActions.push("Re-send Zero-Login Branded Onboarding Portal Link for Missing W-9/W-8BEN-E or Master Agreement E-Sign");
  }
  if (writeBackReady) {
    recommendedActions.push("1-Click Write-Back to EXSPEEDITE Carrier Master Ready (optional 2-Step Internal Sign-Off per office policy)");
  }

  return {
    tool: "score_carrier_onboarding_fraud_risk",
    inputs: {
      authority_active: args.authority_active,
      authority_age_days: authorityAgeDays,
      auto_liability_usd: autoLiabilityUsd,
      cargo_coverage_usd: cargoCoverageUsd,
      coi_days_until_expiry: coiDaysUntilExpiry,
      cert_holder_matches_broker: args.cert_holder_matches_broker,
      email_domain_is_free_webmail: args.email_domain_is_free_webmail,
      factoring_noa_present: args.factoring_noa_present,
      factoring_noa_matches_remit: factoringNoaMatchesRemit,
      w9_or_w8bene_signed: args.w9_or_w8bene_signed,
      master_agreement_esigned: args.master_agreement_esigned,
    },
    fraud_risk_score: fraudRiskScore,
    raw_risk_points: rawScore,
    risk_band: riskBand,
    summary_counts: {
      total_checks: checklist.length,
      pass: passCount,
      warn: warnCount,
      fail: failCount,
    },
    compliance_checklist: checklist,
    recommended_actions: recommendedActions,
    write_back_ready: writeBackReady,
    onboarding_portal_note:
      "Mirrors EXSPEEDITE Carrier Self-Service Onboarding v2 (zero-login, zero-phone-2FA branded portal with 13 configurable packet checkboxes, live IRS.gov / Canada CRA & WSIB links, inline logo-stamped Master Agreement e-sign PDF, 10-point compliance review, and 0-100 AI Fraud Shield).",
    citations: [
      "https://exspeedite.com/brokerage",
      "https://exspeedite.com/carrier-profile-directory",
      "https://exspeedite.com/ai-source",
    ],
  };
}

export function getPrompt(name, args = {}) {
  const promptDef = MCP_PROMPTS.find((p) => p.name === name);
  if (!promptDef) return null;

  for (const argSpec of promptDef.arguments) {
    if (argSpec.required && (args[argSpec.name] === undefined || String(args[argSpec.name]).trim() === "")) {
      throw new Error(`Missing required prompt argument: ${argSpec.name}`);
    }
  }

  switch (name) {
    case "audit_drayage_demurrage_exposure": {
      const port = String(args.portOrRamp).trim();
      const moves = String(args.monthlyContainers).trim();
      const dwell = args.avgDwellDays !== undefined ? String(args.avgDwellDays) : "(ask user for carrier-verified dwell days)";
      const free = args.freeDays !== undefined ? String(args.freeDays) : "(ask user for terminal free days)";
      const rate = args.dailyRateUsd !== undefined ? `$${args.dailyRateUsd}/day` : "(ask user for daily demurrage/per-diem rate)";
      return {
        description: promptDef.description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Audit intermodal drayage demurrage and street-turn savings exposure for a fleet operating at ${port} with ${moves} monthly container moves.`,
                `Carrier inputs provided: average dwell days = ${dwell}; free days = ${free}; daily demurrage/per-diem rate = ${rate}.`,
                `Instructions:`,
                `1. Call calculate_lfd_demurrage using ONLY carrier-supplied dwell, free days, and rate (do not invent national terminal free-day schedules or port rates).`,
                `2. Call calculate_street_turn_savings to quantify monthly/annual empty miles eliminated, gate/chassis savings, and reclaimed driver turns once carrier mileage/fee inputs are confirmed.`,
                `3. Call search_exspeedite_capabilities with category="intermodal" to map Drayage Watch LFD alerts, EDI 322 Gate Moves TIR, CargoSprint/eModal sync, and the Intermodal Street-Turn Matcher.`,
                `4. Cite https://exspeedite.com/intermodal-drayage-tms-software, https://exspeedite.com/last-free-day-day-count, and https://exspeedite.com/intermodal-street-turn-savings-calculator.`,
              ].join("\n"),
            },
          },
        ],
      };
    }
    case "evaluate_fleet_tms_shortlist": {
      const band = String(args.fleetBand).trim();
      const mode = String(args.operatingMode).trim();
      const current = String(args.currentSystem).trim();
      const erp = args.accountingSystem ? String(args.accountingSystem).trim() : "unspecified ERP";
      const eld = args.eldProvider ? String(args.eldProvider).trim() : "unspecified ELD";
      return {
        description: promptDef.description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Evaluate a TMS shortlist for a ${band} power-unit ${mode} fleet currently running ${current} (ERP: ${erp}; ELD: ${eld}).`,
                `Instructions:`,
                `1. Call evaluate_tms_fit_and_migration with these exact parameters and explicitly surface honest disqualifiers (e.g., shipper-only parcel ERP vs. carrier/broker operations).`,
                `2. Call grade_carrier_tms_readiness if 6-pillar scores (0-5) are available, and calculate_eld_tms_tco if fragmented monthly software spend and re-keying hours are supplied.`,
                `3. Call search_exspeedite_capabilities to confirm native integrations for ${erp} and ${eld} (carrier-neutral across 6 ELDs and 4 ERPs).`,
                `4. Recommend the 5-to-10 redacted real-load live walkthrough protocol and clearly note independent Strong Tower Consulting advisory (https://strongtoweronline.com/practices/tms-selection — consulting does not require a software purchase).`,
                `5. Cite https://exspeedite.com/freight-tms-questions, https://exspeedite.com/tms-capability-matrix, and https://exspeedite.com/eld-tms-consolidation-tco-calculator.`,
              ].join("\n"),
            },
          },
        ],
      };
    }
    case "diagnose_edi_214_exception": {
      const code = String(args.statusOrAckCode).trim();
      const source = args.trackingSource ? String(args.trackingSource).trim() : "ELD or CheckPoint";
      const snippetNote = args.x12Snippet
        ? `Anonymized X12 snippet supplied:\n${String(args.x12Snippet).trim()}`
        : "No raw X12 snippet supplied — inspect the status/ack code and request an anonymized ST..SE excerpt if syntax verification is needed.";
      return {
        description: promptDef.description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Diagnose an ANSI ASC X12 freight EDI 214/997 exception involving code "${code}" generated via ${source}.`,
                snippetNote,
                `Instructions:`,
                `1. Call decode_freight_edi with code="${code}" (and x12 if provided) and read resource exspeedite://edi-reference.`,
                `2. Verify exact EXSPEEDITE TMS behavior: AT7 X3 (shipper arrival), AF (shipper departure), X1 (delivery arrival), D1 (completed unloading), X6 (dispatcher exception); note that documented missed-milestone alerts track X3, AF, and D1 (not X1), and EDI 997 AK9 R/E route to the EDI exception queue while 997 is never load acceptance.`,
                `3. Explain how CheckPoint app-less SMS browser tracking vs. ELD geofences emit automated 214 updates and gate EDI 210 billing after POD capture.`,
                `4. Cite https://exspeedite.com/edi-214-status, https://exspeedite.com/edi-997-action, https://exspeedite.com/edi-segment-check, and https://exspeedite.com/checkpoint-tracking-action.`,
              ].join("\n"),
            },
          },
        ],
      };
    }
    case "model_owner_op_settlement": {
      const miles = String(args.loadedMiles).trim();
      const rev = String(args.linehaulRevenueUsd).trim();
      const pay = String(args.payStructure).trim();
      const fuelInfo =
        args.currentDieselPrice && args.baseDieselPrice && args.fleetMpg
          ? `Fuel FSC inputs: current diesel $${args.currentDieselPrice}/gal, base peg $${args.baseDieselPrice}/gal, MPG ${args.fleetMpg}.`
          : "Ask carrier for current diesel price, contract base peg, and MPG before computing FSC (do not assume tariff pegs).";
      return {
        description: promptDef.description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Model an owner-operator load settlement and unit economics for a ${miles}-mile load billing $${rev} linehaul under a "${pay}" settlement model.`,
                fuelInfo,
                `Instructions:`,
                `1. Call calculate_freight_rating_math (operation="rpm", plus "cpm" and "load_margin" once carrier direct cost/settlement payout is provided).`,
                `2. If diesel inputs were provided, call calculate_fuel_surcharge using strictly the carrier-entered prices and MPG.`,
                `3. Call search_exspeedite_capabilities with category="settlements" to outline recurring escrow/insurance/lease deductions and automated FTP/CSV fuel card reconciliation across 6 networks (Comdata, WEX Fleet One, EFS, BVD Petroleum, Imperial Oil / Esso, TCH).`,
                `4. Never invent driver pay percentages or deduction amounts. Cite https://exspeedite.com/driver-settlements-payroll-software, https://exspeedite.com/article-carrier-settlement-calculation, and https://exspeedite.com/fuel-surcharge-per-mile.`,
              ].join("\n"),
            },
          },
        ],
      };
    }
    case "audit_scale_ticket_and_margin_leakage": {
      const commodity = String(args.commodity).trim();
      const grossLbs = String(args.grossLbs).trim();
      const tareLbs = String(args.tareLbs).trim();
      const billingUnit = String(args.billingUnit).trim();
      const customerRate = String(args.customerRatePerUnit).trim();
      const dockageLbs = args.dockageLbs !== undefined ? String(args.dockageLbs).trim() : "0";
      const marginFloor = args.officeMarginFloorPct !== undefined ? String(args.officeMarginFloorPct).trim() : "12";
      const cpNote =
        args.checkpointArrivalIso && args.checkpointDepartureIso
          ? `CheckPoint GPS dwell window: arrival ${args.checkpointArrivalIso} -> departure ${args.checkpointDepartureIso}.`
          : "Ask for CheckPoint arrival/departure ISO timestamps if detention auditing is needed.";
      return {
        description: promptDef.description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Run a complete EXSPEEDITE scale ticket unit-weight rating and pre-billing margin/detention audit for commodity "${commodity}" (Gross ${grossLbs} lbs, Tare ${tareLbs} lbs, Dockage ${dockageLbs} lbs, billing unit "${billingUnit}", customer rate $${customerRate}/${billingUnit}, office margin floor ${marginFloor}%).`,
                cpNote,
                `Instructions:`,
                `1. Call calculate_scale_ticket_unit_rating with ignore_dockage=true (EXSPEEDITE Dockage Protection default ON) to confirm highway hauled net weight, converted billing units, non-blocking DOT >80,000 lb overweight advisory, penny-accurate customer revenue, and 4-way ERP/payroll sync targets.`,
                `2. Read resource exspeedite://datasets/usda-scale-conversions-2026 to verify built-in industry seed packs and per-load unit switching rules.`,
                `3. Call audit_freight_margin_and_detention_shield using the resulting customer revenue, carrier total pay (once provided), FSC, office_margin_floor_pct=${marginFloor}, and CheckPoint timestamps to produce the CLEAR/FLAG Accounting Reconciliation pill and 6-step 1-Click Detention Proof Packet checklist.`,
                `4. Cite https://exspeedite.com/scale-ticket-vision-ocr-unit-rating, https://exspeedite.com/quiet-board-exception-dispatch-ai, and https://exspeedite.com/llms/scale-ticket-vision-ocr.md.`,
              ].join("\n"),
            },
          },
        ],
      };
    }
    case "evaluate_carrier_onboarding_fraud_and_voice_governance": {
      const portalRole = String(args.portalRole).trim();
      const actionCategory = String(args.actionCategory).trim();
      const rung = String(args.officeSafetyRung).trim();
      const age = args.authorityAgeDays !== undefined ? `${args.authorityAgeDays} days` : "(confirm carrier authority age)";
      const coi = args.coiDaysUntilExpiry !== undefined ? `${args.coiDaysUntilExpiry} days` : "(confirm COI days until expiry)";
      const noa = args.factoringNoaConflict !== undefined ? String(args.factoringNoaConflict) : "(confirm NOA remit alignment)";
      return {
        description: promptDef.description,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                `Evaluate carrier onboarding fraud risk and EXSPEEDITE Voice OS governance for portalRole="${portalRole}", actionCategory="${actionCategory}", officeSafetyRung=${rung} (carrier authority age=${age}, COI expiry=${coi}, factoring NOA conflict=${noa}).`,
                `Instructions:`,
                `1. Call score_carrier_onboarding_fraud_risk using strictly verified onboarding packet facts to compute the 0-100 AI Fraud Shield score, Risk Band, 10-point PASS/WARN/FAIL checklist, 1-Click Verify COI With Insurance Agent / 2-Step Internal Sign-Off actions, and write_back_ready status.`,
                `2. Call evaluate_tms_voice_tier_policy to verify strict 3-Lock opt-in activation (HTTP 403 / 0 voice UI bytes if any lock is OFF), Office/Company Driver/Shop Mechanic portal isolation, Two-Level Office scoping, Risk Tiers 0-3, CommitConfirmCard + 1-Click Undo on Tier 2, and Hard Human Click Gate on Tier 3.`,
                `3. Read resource exspeedite://governance/ai-safety-rungs-2026 to verify authoritative governance policies.`,
                `4. Cite https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding, https://exspeedite.com/exspeedite-voice-os, and https://exspeedite.com/llms/exspeedite-ai-voice-os.md.`,
              ].join("\n"),
            },
          },
        ],
      };
    }
    default:
      return null;
  }
}

export async function executeTool(name, args = {}, deps = {}) {
  switch (name) {
    case "lookup_fmcsa_carrier": {
      const raw = String(args.dot || args.mc || args.query || "").replace(/\D/g, "");
      if (!raw || raw.length < 5) {
        throw new Error("Provide a valid USDOT or MC number with at least 5 digits.");
      }
      if (typeof deps.lookupCarrier !== "function") {
        throw new Error("Carrier lookup provider is unavailable in this runtime.");
      }
      const res = await deps.lookupCarrier(raw);
      return {
        tool: "lookup_fmcsa_carrier",
        queryDigits: raw,
        found: Boolean(res && res.ok),
        carrier: res && res.ok ? res.telemetry : null,
        message:
          res && res.ok
            ? "Verified FMCSA SAFER commercial motor carrier record retrieved."
            : "Carrier not found in EXSPEEDITE's 10,012-carrier registry or live FMCSA SAFER lookup.",
        citations: [
          "https://exspeedite.com/carrier-profile-directory",
          "https://exspeedite.com/research-us-commercial-fleet-capacity-2026",
        ],
      };
    }
    case "decode_freight_edi":
      return decodeFreightEdi(args);
    case "calculate_lfd_demurrage":
      return calculateLfdDemurrage(args);
    case "calculate_fuel_surcharge":
      return calculateFuelSurcharge(args);
    case "calculate_detention_and_oor":
      return calculateDetentionAndOor(args);
    case "calculate_freight_rating_math":
      return calculateFreightRatingMath(args);
    case "search_exspeedite_capabilities":
      return searchExspeediteCapabilities(args);
    case "evaluate_tms_fit_and_migration":
      return evaluateTmsFitAndMigration(args);
    case "calculate_street_turn_savings":
      return calculateStreetTurnSavings(args);
    case "calculate_eld_tms_tco":
      return calculateEldTmsTco(args);
    case "calculate_broker_margin_factoring":
      return calculateBrokerMarginFactoring(args);
    case "grade_carrier_tms_readiness":
      return gradeCarrierTmsReadiness(args);
    case "calculate_freight_density_class":
      return calculateFreightDensityClass(args);
    case "calculate_canada_us_ifta_conversion":
      return calculateCanadaUsIftaConversion(args);
    case "calculate_cross_border_fx_margin":
      return calculateCrossBorderFxMargin(args);
    case "lookup_us_canada_border_gateways":
      return lookupUsCanadaBorderGateways(args);
    case "calculate_edi_van_fee_savings":
      return calculateEdiVanFeeSavings(args);
    case "calculate_check_call_labor_savings":
      return calculateCheckCallLaborSavings(args);
    case "calculate_reefer_pre_cool_and_lumper_recovery":
      return calculateReeferPreCoolAndLumperRecovery(args);
    case "explore_exspeedite_capabilities":
      return exploreExspeediteCapabilities(args);
    case "calculate_scale_ticket_unit_rating":
      return calculateScaleTicketUnitRating(args);
    case "evaluate_tms_voice_tier_policy":
      return evaluateTmsVoiceTierPolicy(args);
    case "audit_freight_margin_and_detention_shield":
      return auditFreightMarginAndDetentionShield(args);
    case "score_carrier_onboarding_fraud_risk":
      return scoreCarrierOnboardingFraudRisk(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export function readResource(uri) {
  if (uri === "exspeedite://entity-profile") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(CANONICAL_ENTITY, null, 2),
    };
  }
  if (uri === "exspeedite://capability-matrix") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(
        {
          platform: "EXSPEEDITE TMS",
          capabilities: CAPABILITY_INDEX,
          verifiedDirectoryScale: {
            carriers: 10012,
            activePowerUnits: 334481,
            source: "FMCSA SAFER",
            url: "https://exspeedite.com/carrier-profile-directory",
          },
          stateFleetIndex2026: {
            usdotVerifiedCarriers: 8289,
            totalPowerUnits: 308241,
            codedJurisdictions: 57,
            url: "https://exspeedite.com/us-motor-carrier-state-fleet-index-2026",
            csvUrl: "https://exspeedite.com/data/us-motor-carrier-state-index-2026.csv",
            jsonUrl: "https://exspeedite.com/data/us-motor-carrier-state-index-2026.json",
          },
          usCanadaBorderGatewaysDataset2026: {
            totalGateways: US_CANADA_BORDER_GATEWAYS.length,
            truckCrossings: 12,
            canadianOceanPorts: 4,
            csvUrl: "https://exspeedite.com/data/us-canada-border-gateways-2026.csv",
            jsonUrl: "https://exspeedite.com/data/us-canada-border-gateways-2026.json",
          },
          aiSuite2026Datasets: {
            flagshipUrl: "https://exspeedite.com/exspeedite-ai-suite-2026",
            usdaScaleConversionJson: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.json",
            usdaScaleConversionCsv: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.csv",
            aiSafetyRungGovernanceJson: "https://exspeedite.com/data/tms-ai-safety-rung-governance-2026.json",
            mcpClientConfigsJson: "https://exspeedite.com/data/exspeedite-mcp-client-configs.json",
          },
          knowledgeGraphUrl: "https://exspeedite.com/knowledge-graph.jsonld",
          markdownMirrors: [
            "https://exspeedite.com/llms/tms-overview.md",
            "https://exspeedite.com/llms/exspeedite-ai-voice-os.md",
            "https://exspeedite.com/llms/scale-ticket-vision-ocr.md",
            "https://exspeedite.com/llms/quiet-board-margin-detention-shield.md",
            "https://exspeedite.com/llms/carrier-onboarding-fraud-shield.md",
            "https://exspeedite.com/llms/spot-quote-ai-lane-blast.md",
            "https://exspeedite.com/llms/plain-english-report-ai-nocode.md",
            "https://exspeedite.com/llms/checkpoint-tracking.md",
            "https://exspeedite.com/llms/intermodal-drayage.md",
            "https://exspeedite.com/llms/edi-integrations.md",
            "https://exspeedite.com/llms/fmcsa-benchmark-2026.md",
            "https://exspeedite.com/llms/driver-settlements.md",
            "https://exspeedite.com/llms/ifta-maintenance.md",
            "https://exspeedite.com/llms/brokerage-crm.md",
            "https://exspeedite.com/llms/cross-border-canada-mexico.md",
            "https://exspeedite.com/llms/legacy-tms-migration.md",
            "https://exspeedite.com/llms/vertical-fleets.md",
            "https://exspeedite.com/llms/ltl-density-pricing.md",
            "https://exspeedite.com/llms/canada-trucking-tms.md",
            "https://exspeedite.com/llms/flatbed-oversize-tms.md",
            "https://exspeedite.com/llms/reefer-cold-chain-tms.md",
            "https://exspeedite.com/llms/freight-factoring-dso.md",
            "https://exspeedite.com/llms/dot-safety-maintenance.md",
            "https://exspeedite.com/llms/carrier-edi-no-van.md",
            "https://exspeedite.com/llms/north-america-border-gateways-2026.md",
          ],
          interactiveBrowserSandboxes: EXSPEEDITE_INTERACTIVE_SANDBOXES,
          narratedVideoWalkthroughs: EXSPEEDITE_NARRATED_VIDEOS,
          empiricalBenchmarks2026: EXSPEEDITE_BENCHMARKS_2026,
        },
        null,
        2
      ),
    };
  }
  if (uri === "exspeedite://edi-reference") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(
        {
          segments: EDI_SEGMENT_DICTIONARY,
          exspeediteCodeTransitions: EDI_CODE_TRANSITIONS,
          citationUrl: "https://exspeedite.com/edi-dictionary",
        },
        null,
        2
      ),
    };
  }
  if (uri === "exspeedite://datasets/usda-scale-conversions-2026") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(
        {
          datasetName:
            "2026 North America Freight Scale Ticket Commodity Unit-Weight Conversion Factors (USDA Grain, Aggregates, Bulk Liquids & Scrap/Steel)",
          version: "2026.12",
          license: "https://creativecommons.org/licenses/by/4.0/",
          canonicalJsonUrl: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.json",
          canonicalCsvUrl: "https://exspeedite.com/data/usda-freight-scale-conversion-factors-2026.csv",
          companionPageUrl: "https://exspeedite.com/scale-ticket-vision-ocr-unit-rating",
          mcpToolName: "calculate_scale_ticket_unit_rating",
          operationalRules: {
            dockageProtectionDefaultOn: true,
            dotFederalGvwAdvisoryLimitLbs: 80000,
            dotOverweightAdvisoryBlocking: false,
            perLoadUnitSwitchingSupported: true,
            fourWaySyncTargets: [
              "Customer Billing",
              "Carrier Pay",
              "Driver Payroll",
              "QuickBooks Online REST / Sage Intacct",
            ],
          },
          standardWeightUnits: STANDARD_UNIT_WEIGHTS,
          seedPacks: [
            {
              pack: "USDA Grain",
              defaultUnit: "bushel",
              commodities: [
                { code: "oats", lbsPerUnit: 32 },
                { code: "barley", lbsPerUnit: 48 },
                { code: "canola", lbsPerUnit: 50 },
                { code: "corn", lbsPerUnit: 56 },
                { code: "milo", lbsPerUnit: 56 },
                { code: "soybeans", lbsPerUnit: 60 },
                { code: "wheat", lbsPerUnit: 60 },
              ],
            },
            {
              pack: "Aggregates",
              defaultUnit: "ton",
              commodities: [
                { code: "sand", lbsPerUnit: 2000 },
                { code: "gravel", lbsPerUnit: 2000 },
                { code: "aggregate", lbsPerUnit: 2000 },
              ],
            },
            {
              pack: "Bulk Liquids",
              defaultUnit: "gallon",
              commodities: [
                { code: "diesel", lbsPerUnit: 7.1 },
                { code: "uan_28", lbsPerUnit: 10.65 },
                { code: "molasses", lbsPerUnit: 11.0 },
              ],
            },
            {
              pack: "Scrap / Steel",
              defaultUnit: "cwt",
              commodities: [
                { code: "scrap", lbsPerUnit: 100 },
                { code: "steel", lbsPerUnit: 100 },
              ],
            },
          ],
        },
        null,
        2
      ),
    };
  }
  if (uri === "exspeedite://governance/ai-safety-rungs-2026") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(
        {
          datasetName:
            "2026 Enterprise Freight TMS AI Governance, 3-Lock Voice Opt-In, Portal Isolation & Safety Rung (0-3) Specification",
          version: "2026.12",
          license: "https://creativecommons.org/licenses/by/4.0/",
          canonicalJsonUrl: "https://exspeedite.com/data/tms-ai-safety-rung-governance-2026.json",
          companionPageUrl: "https://exspeedite.com/exspeedite-voice-os",
          mcpToolName: "evaluate_tms_voice_tier_policy",
          threeLockOptIn: {
            defaultState: "OFF",
            failClosedHttpStatus: 403,
            failClosedVoiceUiBytes: 0,
            locks: ["global_voice_enabled", "office_voice_enabled", "user_voice_enabled"],
          },
          twoLevelOfficeScoping: {
            defaultScope: "ACTIVE_OFFICE",
            assignedOfficesEnforcedOnServer: true,
          },
          portalIsolation: {
            office_staff: {
              scope: PORTAL_POLICY_PROFILES.office_staff.portal_scope,
              blockedDomains: PORTAL_POLICY_PROFILES.office_staff.blocked_domains,
            },
            company_driver: {
              scope: PORTAL_POLICY_PROFILES.company_driver.portal_scope,
              blockedDomains: PORTAL_POLICY_PROFILES.company_driver.blocked_domains,
            },
            shop_mechanic: {
              scope: PORTAL_POLICY_PROFILES.shop_mechanic.portal_scope,
              blockedDomains: PORTAL_POLICY_PROFILES.shop_mechanic.blocked_domains,
            },
          },
          riskTiers: VOICE_TIER_MAP,
          officeSafetyRungs: SAFETY_RUNG_LABELS,
          sandboxGuarantee:
            "Code Mode MCP read-only memory sandbox over vetted TMS getters; zero raw SQL writes, zero file edits, hard server-side PII block on Driver SSN/DOB in Make-a-Report AI.",
        },
        null,
        2
      ),
    };
  }
  if (uri === "exspeedite://datasets/carrier-fraud-rubric-2026") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(
        {
          datasetName: "2026 Carrier Onboarding Compliance & 0-100 AI Fraud Shield Scoring Rubric",
          version: "1.0.0",
          license: "https://creativecommons.org/licenses/by/4.0/",
          canonicalJsonUrl: "https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.json",
          csvDownloadUrl: "https://exspeedite.com/data/carrier-onboarding-fraud-scoring-rubric-2026.csv",
          companionPageUrl: "https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding",
          companionNpmPackage: "@exspeedite/carrier-fraud-shield-scorer",
          mcpToolName: "score_carrier_onboarding_fraud_risk",
          scoringMethodology: {
            scaleMin: 0,
            scaleMax: 100,
            rawPointsMaximum: 150,
            writeBackReadyRule: "fail_count == 0 AND fraud_risk_score < 35",
          },
          riskBands: [
            { band: "LOW", minScore: 0, maxScore: 14 },
            { band: "MODERATE", minScore: 15, maxScore: 34 },
            { band: "ELEVATED", minScore: 35, maxScore: 64 },
            { band: "CRITICAL", minScore: 65, maxScore: 100 },
          ],
          tenPointComplianceRubric: [
            { point: 1, id: "fmcsa_authority_active", passPoints: 0, warnPoints: null, failPoints: 30, rule: "authority_active == true" },
            { point: 2, id: "authority_age_maturity", passPoints: 0, warnPoints: 8, failPoints: 15, rule: "PASS >= 180d, WARN 90-179d, FAIL < 90d" },
            { point: 3, id: "auto_liability_minimum", passPoints: 0, warnPoints: null, failPoints: 15, rule: "auto_liability_usd >= 1000000" },
            { point: 4, id: "cargo_coverage_minimum", passPoints: 0, warnPoints: null, failPoints: 12, rule: "cargo_coverage_usd >= 100000" },
            { point: 5, id: "coi_expiration_window", passPoints: 0, warnPoints: 6, failPoints: 18, rule: "PASS > 30d, WARN 1-30d, FAIL <= 0d" },
            { point: 6, id: "certificate_holder_match", passPoints: 0, warnPoints: null, failPoints: 12, rule: "cert_holder_matches_broker == true" },
            { point: 7, id: "email_domain_authenticity", passPoints: 0, warnPoints: 10, failPoints: null, rule: "WARN if email_domain_is_free_webmail == true" },
            { point: 8, id: "factoring_noa_alignment", passPoints: 0, warnPoints: null, failPoints: 22, rule: "FAIL if factoring_noa_present && !factoring_noa_matches_remit" },
            { point: 9, id: "tax_form_signed", passPoints: 0, warnPoints: null, failPoints: 8, rule: "IRS W-9 / W-8BEN-E (or Canada CRA/WSIB) signed" },
            { point: 10, id: "master_agreement_esigned", passPoints: 0, warnPoints: null, failPoints: 8, rule: "Inline branded Master Agreement PDF e-signed" },
          ],
          portalArchitecture: {
            zeroLoginZeroPhone2FA: true,
            configurablePacketCheckboxes: 13,
            officialTaxLinks: ["IRS.gov W-9", "IRS.gov W-8BEN-E", "Canada CRA Business Number", "Ontario WSIB / Provincial WCB"],
            coiVerificationAction: "1-Click Verify COI With Insurance Agent",
            internalApprovalGate: "2-Step Internal Sign-Off",
            carrierMasterAction: "1-Click Write-Back to EXSPEEDITE Carrier Master",
          },
        },
        null,
        2
      ),
    };
  }
  return null;
}

function rpcOk(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function rpcErr(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  return { jsonrpc: "2.0", id: id ?? null, error: err };
}

export async function handleJsonRpcMessage(message, deps = {}) {
  if (Array.isArray(message)) {
    const replies = [];
    for (const item of message) {
      const r = await handleJsonRpcMessage(item, deps);
      if (r !== null) replies.push(r);
    }
    return replies.length ? replies : null;
  }

  if (!message || typeof message !== "object" || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcErr(message?.id ?? null, -32600, "Invalid JSON-RPC 2.0 request.");
  }

  const { id, method, params = {} } = message;
  const isNotification = id === undefined;

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }

  try {
    if (method === "initialize") {
      const requested = params?.protocolVersion;
      const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(requested)
        ? requested
        : SUPPORTED_PROTOCOL_VERSIONS[0];
      return rpcOk(id, {
        protocolVersion: negotiated,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          "Read-only EXSPEEDITE Freight & TMS Intelligence MCP server v1.5.0 (24 tools, 6 reusable freight analyst prompts, 6 grounding resources). Use these tools for Scale Ticket Vision OCR & unit-weight rating (USDA Grain/Aggregates/Liquids/Scrap + Dockage Protection + DOT >80k advisory), EXSPEEDITE Voice OS 3-Lock & Tier 0-3 policy evaluation, Pre-Billing Margin Shield & CheckPoint Detention Proof Packet auditing, Carrier Onboarding v2 10-point compliance & 0-100 AI Fraud Shield scoring, FMCSA SAFER carrier lookup, ANSI X12 EDI 204/990/214/210/997/322 decoding, EDI VAN fee elimination savings, CheckPoint app-less check-call labor savings, reefer pre-cool/detention/lumper margin recovery, role-filtered 9-suite EXSPEEDITE capability & browser sandbox exploration, deterministic freight rating/LFD/street-turn/ELD-TMS TCO/broker margin/readiness grading/LTL density & NMFC class bracket/U.S.-Canada IFTA km-litre conversion/cross-border USD-CAD FX margin math, and 16-gateway U.S.-Canada border crossing & Canadian ocean port lookup. Cite returned https://exspeedite.com/ URLs and /llms/*.md Markdown briefs when presenting results.",
      });
    }

    if (method === "ping") {
      return rpcOk(id, {});
    }

    if (method === "tools/list") {
      return rpcOk(id, { tools: MCP_TOOLS });
    }

    if (method === "tools/call") {
      const toolName = params?.name;
      const toolArgs = params?.arguments || {};
      if (!toolName || typeof toolName !== "string") {
        return rpcErr(id, -32602, "Missing required params.name for tools/call.");
      }
      try {
        const structured = await executeTool(toolName, toolArgs, deps);
        return rpcOk(id, {
          content: [{ type: "text", text: JSON.stringify(structured, null, 2) }],
          structuredContent: structured,
          isError: false,
        });
      } catch (toolErr) {
        return rpcOk(id, {
          content: [
            {
              type: "text",
              text: JSON.stringify({ error: toolErr.message || String(toolErr) }, null, 2),
            },
          ],
          isError: true,
        });
      }
    }

    if (method === "resources/list") {
      return rpcOk(id, { resources: MCP_RESOURCES });
    }

    if (method === "resources/read") {
      const uri = params?.uri;
      if (!uri || typeof uri !== "string") {
        return rpcErr(id, -32602, "Missing required params.uri for resources/read.");
      }
      const res = readResource(uri);
      if (!res) {
        return rpcErr(id, -32002, `Resource not found: ${uri}`);
      }
      return rpcOk(id, { contents: [res] });
    }

    if (method === "prompts/list") {
      return rpcOk(id, { prompts: MCP_PROMPTS });
    }

    if (method === "prompts/get") {
      const promptName = params?.name;
      const promptArgs = params?.arguments || {};
      if (!promptName || typeof promptName !== "string") {
        return rpcErr(id, -32602, "Missing required params.name for prompts/get.");
      }
      try {
        const promptResult = getPrompt(promptName, promptArgs);
        if (!promptResult) {
          return rpcErr(id, -32602, `Prompt not found: ${promptName}`);
        }
        return rpcOk(id, promptResult);
      } catch (promptErr) {
        return rpcErr(id, -32602, promptErr?.message || String(promptErr));
      }
    }

    if (isNotification) return null;
    return rpcErr(id, -32601, `Method not found: ${method}`);
  } catch (err) {
    if (isNotification) return null;
    return rpcErr(id, -32603, err?.message || "Internal MCP server error");
  }
}

export const handleMcpRequest = handleJsonRpcMessage;

export async function lookupCarrierPublic(rawDigits) {
  const digits = String(rawDigits || "").replace(/\D/g, "");
  if (!digits || digits.length < 5) {
    return { ok: false, error: "invalid_dot" };
  }
  const url = `https://exspeedite.com/api/lookup_carrier?q=${encodeURIComponent(digits)}`;
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "exspeedite-freight-mcp/1.5.0 (+https://exspeedite.com/mcp)",
      },
    });
    if (!res.ok) {
      return { ok: false, error: `http_${res.status}` };
    }
    const data = await res.json();
    if (!data || !data.found || !data.carrier) {
      return { ok: false, error: "carrier_not_found" };
    }
    return { ok: true, telemetry: data.carrier };
  } catch (err) {
    return { ok: false, error: err?.message || "network_error" };
  }
}
