#!/usr/bin/env node
/**
 * EXSPEEDITE Freight & TMS Intelligence MCP Server (stdio transport + self-test)
 * Usage:
 *   npx -y @exspeedite/freight-mcp-server
 *   node src/index.js --self-test
 */
import {
  handleJsonRpcMessage,
  lookupCarrierPublic,
  MCP_TOOLS,
  MCP_RESOURCES,
  MCP_PROMPTS,
} from "./tools.js";

async function runSelfTest() {
  const deps = {
    lookupCarrier: async (digits) => ({
      ok: true,
      telemetry: {
        dotNumber: digits,
        mcNumber: "",
        legalName: "VERIFIED TEST FIXTURE (OFFLINE UNIT CHECK)",
        powerUnits: 42,
        phyCity: "Minneapolis",
        phyState: "MN",
        source: "Offline unit test stub",
      },
    }),
  };

  const cases = [
    {
      label: "initialize",
      req: {
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-11-25",
          capabilities: {},
          clientInfo: { name: "self-test", version: "1.0.0" },
        },
      },
      assert: (r) =>
        r?.result?.serverInfo?.name === "com.exspeedite/freight-tools" &&
        r?.result?.serverInfo?.version === "1.5.0" &&
        r?.result?.capabilities?.prompts?.listChanged === false,
    },
    {
      label: "tools/list",
      req: { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
      assert: (r) => Array.isArray(r?.result?.tools) && r.result.tools.length === 24,
    },
    {
      label: "prompts/list",
      req: { jsonrpc: "2.0", id: 201, method: "prompts/list", params: {} },
      assert: (r) => Array.isArray(r?.result?.prompts) && r.result.prompts.length === 6,
    },
    {
      label: "prompts/get:audit_drayage_demurrage_exposure",
      req: {
        jsonrpc: "2.0",
        id: 202,
        method: "prompts/get",
        params: {
          name: "audit_drayage_demurrage_exposure",
          arguments: { portOrRamp: "Port of Savannah", monthlyContainers: "450", avgDwellDays: "7", freeDays: "4", dailyRateUsd: "195" },
        },
      },
      assert: (r) =>
        r?.result?.messages?.[0]?.role === "user" &&
        r.result.messages[0].content.text.includes("calculate_street_turn_savings"),
    },
    {
      label: "prompts/get:evaluate_fleet_tms_shortlist",
      req: {
        jsonrpc: "2.0",
        id: 203,
        method: "prompts/get",
        params: {
          name: "evaluate_fleet_tms_shortlist",
          arguments: { fleetBand: "51-150", operatingMode: "hybrid", currentSystem: "TruckMate", accountingSystem: "Sage Intacct", eldProvider: "Samsara" },
        },
      },
      assert: (r) =>
        r?.result?.messages?.[0]?.role === "user" &&
        r.result.messages[0].content.text.includes("Strong Tower Consulting"),
    },
    {
      label: "prompts/get:diagnose_edi_214_exception",
      req: {
        jsonrpc: "2.0",
        id: 204,
        method: "prompts/get",
        params: {
          name: "diagnose_edi_214_exception",
          arguments: { statusOrAckCode: "AK9 R", trackingSource: "CheckPoint" },
        },
      },
      assert: (r) =>
        r?.result?.messages?.[0]?.role === "user" &&
        r.result.messages[0].content.text.includes("decode_freight_edi"),
    },
    {
      label: "prompts/get:model_owner_op_settlement",
      req: {
        jsonrpc: "2.0",
        id: 205,
        method: "prompts/get",
        params: {
          name: "model_owner_op_settlement",
          arguments: { loadedMiles: "620", linehaulRevenueUsd: "2170", payStructure: "75% of gross" },
        },
      },
      assert: (r) =>
        r?.result?.messages?.[0]?.role === "user" &&
        r.result.messages[0].content.text.includes("calculate_freight_rating_math"),
    },
    {
      label: "prompts/get:audit_scale_ticket_and_margin_leakage",
      req: {
        jsonrpc: "2.0",
        id: 206,
        method: "prompts/get",
        params: {
          name: "audit_scale_ticket_and_margin_leakage",
          arguments: {
            commodity: "corn",
            grossLbs: "81400",
            tareLbs: "29800",
            billingUnit: "bushel",
            customerRatePerUnit: "0.42",
            dockageLbs: "950",
          },
        },
      },
      assert: (r) =>
        r?.result?.messages?.[0]?.role === "user" &&
        r.result.messages[0].content.text.includes("calculate_scale_ticket_unit_rating") &&
        r.result.messages[0].content.text.includes("audit_freight_margin_and_detention_shield"),
    },
    {
      label: "prompts/get:evaluate_carrier_onboarding_fraud_and_voice_governance",
      req: {
        jsonrpc: "2.0",
        id: 207,
        method: "prompts/get",
        params: {
          name: "evaluate_carrier_onboarding_fraud_and_voice_governance",
          arguments: {
            portalRole: "office_staff",
            actionCategory: "operational_commit",
            officeSafetyRung: "2",
          },
        },
      },
      assert: (r) =>
        r?.result?.messages?.[0]?.role === "user" &&
        r.result.messages[0].content.text.includes("score_carrier_onboarding_fraud_risk") &&
        r.result.messages[0].content.text.includes("evaluate_tms_voice_tier_policy"),
    },
    {
      label: "resources/list",
      req: { jsonrpc: "2.0", id: 3, method: "resources/list", params: {} },
      assert: (r) => Array.isArray(r?.result?.resources) && r.result.resources.length === 6,
    },
    {
      label: "resources/read entity-profile",
      req: { jsonrpc: "2.0", id: 4, method: "resources/read", params: { uri: "exspeedite://entity-profile" } },
      assert: (r) => r?.result?.contents?.[0]?.text?.includes("Exspeedite LLC"),
    },
    {
      label: "resources/read usda-scale-conversions-2026",
      req: {
        jsonrpc: "2.0",
        id: 301,
        method: "resources/read",
        params: { uri: "exspeedite://datasets/usda-scale-conversions-2026" },
      },
      assert: (r) => r?.result?.contents?.[0]?.text?.includes("dockageProtectionDefaultOn"),
    },
    {
      label: "resources/read ai-safety-rungs-2026",
      req: {
        jsonrpc: "2.0",
        id: 302,
        method: "resources/read",
        params: { uri: "exspeedite://governance/ai-safety-rungs-2026" },
      },
      assert: (r) => r?.result?.contents?.[0]?.text?.includes("failClosedVoiceUiBytes"),
    },
    {
      label: "resources/read carrier-fraud-rubric-2026",
      req: {
        jsonrpc: "2.0",
        id: 303,
        method: "resources/read",
        params: { uri: "exspeedite://datasets/carrier-fraud-rubric-2026" },
      },
      assert: (r) => r?.result?.contents?.[0]?.text?.includes("writeBackReadyRule"),
    },
    {
      label: "tool:lookup_fmcsa_carrier",
      req: { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "lookup_fmcsa_carrier", arguments: { dot: "123456" } } },
      assert: (r) => r?.result?.isError === false && r.result.structuredContent?.found === true,
    },
    {
      label: "tool:decode_freight_edi",
      req: {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: {
          name: "decode_freight_edi",
          arguments: {
            x12: "ST*204*0001~B2**ABCD**LOAD100**PP~B2A*04~SE*4*0001~",
            code: "D1",
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.parsedSnippet?.detectedTransactionSet === "204" &&
        r.result.structuredContent?.parsedSnippet?.exspeediteTransitions?.[0]?.code === "B2A 04" &&
        r.result.structuredContent?.codeMatches?.[0]?.code === "D1",
    },
    {
      label: "tool:calculate_lfd_demurrage",
      req: {
        jsonrpc: "2.0",
        id: 7,
        method: "tools/call",
        params: { name: "calculate_lfd_demurrage", arguments: { dwellDays: 7, freeDays: 4, dailyRate: 195 } },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.chargeableDays === 3 &&
        r.result.structuredContent?.estimatedChargeUsd === 585,
    },
    {
      label: "tool:calculate_fuel_surcharge",
      req: {
        jsonrpc: "2.0",
        id: 8,
        method: "tools/call",
        params: {
          name: "calculate_fuel_surcharge",
          arguments: { currentDieselPrice: 5.695, baseDieselPrice: 1.25, milesPerGallon: 6.5, tripMiles: 500 },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.fuelSurchargePerMileUsd === 0.6838 &&
        r.result.structuredContent?.totalFuelSurchargeUsd === 341.9,
    },
    {
      label: "tool:calculate_detention_and_oor",
      req: {
        jsonrpc: "2.0",
        id: 9,
        method: "tools/call",
        params: {
          name: "calculate_detention_and_oor",
          arguments: {
            dwellMinutes: 195,
            freeMinutes: 120,
            detentionHourlyRate: 80,
            actualMiles: 540,
            paidMiles: 500,
            oorCostPerMile: 2.1,
            currentDaysToInvoice: 14,
            targetDaysToInvoice: 1,
            revenueInCycle: 500000,
            annualCarryRatePercent: 10,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.detention?.billableMinutes === 75 &&
        r.result.structuredContent?.outOfRoute?.outOfRouteMiles === 40 &&
        r.result.structuredContent?.billingCycleCarry?.billingDayGap === 13,
    },
    {
      label: "tool:calculate_freight_rating_math",
      req: {
        jsonrpc: "2.0",
        id: 10,
        method: "tools/call",
        params: {
          name: "calculate_freight_rating_math",
          arguments: { operation: "density_pcf", lengthInches: 48, widthInches: 40, heightInches: 48, weightPounds: 800 },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.cubicFeet === 53.3333 &&
        r.result.structuredContent?.poundsPerCubicFoot === 15,
    },
    {
      label: "tool:search_exspeedite_capabilities",
      req: {
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: { name: "search_exspeedite_capabilities", arguments: { query: "CheckPoint app-less GPS" } },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.matches?.[0]?.category === "checkpoint",
    },
    {
      label: "tool:evaluate_tms_fit_and_migration",
      req: {
        jsonrpc: "2.0",
        id: 12,
        method: "tools/call",
        params: {
          name: "evaluate_tms_fit_and_migration",
          arguments: {
            fleetBand: "51-150",
            operatingMode: "hybrid",
            currentSystem: "TruckMate",
            wantDispatchPlusBilling: true,
            accountingSystem: "Sage Intacct",
            eldProvider: "Samsara",
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        Array.isArray(r.result.structuredContent?.honestDisqualifiers) &&
        r.result.structuredContent.citations.includes("https://exspeedite.com/freight-tms-questions"),
    },
    {
      label: "tool:calculate_street_turn_savings",
      req: {
        jsonrpc: "2.0",
        id: 13,
        method: "tools/call",
        params: {
          name: "calculate_street_turn_savings",
          arguments: {
            monthlyContainerMoves: 400,
            currentMatchPercent: 5,
            targetMatchPercent: 20,
            emptyMilesSavedPerTurn: 38,
            drayCostPerMile: 2.85,
            gateFeePerAvoidedMove: 65,
            chassisDaysAvoidedPerTurn: 1,
            dailyChassisPerDiemRate: 40,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.incrementalMonthlyTurns === 60 &&
        r.result.structuredContent?.annualEmptyMilesEliminated === 27360 &&
        r.result.structuredContent?.annualTotalCashSavingsUsd === 153576 &&
        r.result.structuredContent.citations.includes("https://exspeedite.com/intermodal-street-turn-savings-calculator"),
    },
    {
      label: "tool:calculate_eld_tms_tco",
      req: {
        jsonrpc: "2.0",
        id: 14,
        method: "tools/call",
        params: {
          name: "calculate_eld_tms_tco",
          arguments: {
            fleetTruckCount: 50,
            currentMonthlySpendPerTruck: 145,
            targetConsolidatedSpendPerTruck: 85,
            rekeyingHoursPerWeek: 25,
            hourlyLaborCost: 34,
            annualFreightRevenue: 10000000,
            accessorialLeakagePercent: 0.8,
            oneTimeMigrationCost: 15000,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.annualSoftwareSavingsUsd === 36000 &&
        r.result.structuredContent?.annualRekeyingLaborCostUsd === 44200 &&
        r.result.structuredContent?.annualAccessorialLeakageUsd === 80000 &&
        r.result.structuredContent?.totalAnnualModeledSavingsUsd === 160200 &&
        r.result.structuredContent?.estimatedPaybackMonths === 1.1 &&
        r.result.structuredContent.citations.includes("https://exspeedite.com/eld-tms-consolidation-tco-calculator"),
    },
    {
      label: "tool:calculate_broker_margin_factoring",
      req: {
        jsonrpc: "2.0",
        id: 15,
        method: "tools/call",
        params: {
          name: "calculate_broker_margin_factoring",
          arguments: {
            shipperRevenue: 2400,
            carrierBuyRate: 2000,
            loadsPerMonth: 250,
            agentCommissionPercent: 25,
            quickPayDiscountPercent: 2,
            quickPayAdoptionPercent: 50,
            factoringFeePercent: 2.5,
            dsoDays: 35,
            creditLineAprPercent: 9,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.perLoad?.grossMarginUsd === 400 &&
        r.result.structuredContent?.perLoad?.agentCommissionUsd === 100 &&
        r.result.structuredContent?.perLoad?.houseNetSpreadBeforeFinancingUsd === 300 &&
        r.result.structuredContent?.perLoad?.quickPayRevenueUsd === 20 &&
        r.result.structuredContent?.perLoad?.factoringFeeCostUsd === 60 &&
        r.result.structuredContent?.quickPayVsFactoringComparison?.dsoDays === 35 &&
        r.result.structuredContent.citations.includes("https://exspeedite.com/broker-gross-margin-calculator"),
    },
    {
      label: "tool:grade_carrier_tms_readiness",
      req: {
        jsonrpc: "2.0",
        id: 16,
        method: "tools/call",
        params: {
          name: "grade_carrier_tms_readiness",
          arguments: {
            dispatchAndHosAutomation: 3,
            ratingAndFscAutomation: 2,
            billingAndErpIntegration: 1,
            visibilityAndEdiAutomation: 2,
            settlementsAndFuelReconciliation: 3,
            iftaSafetyAndMaintenanceControl: 1,
            fleetSizeBand: "51-150",
            currentSystem: "TruckMate",
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.overallReadinessScore === 40 &&
        r.result.structuredContent?.letterGrade === "D" &&
        r.result.structuredContent.citations.includes("https://exspeedite.com/carrier-tms-readiness-grader"),
    },
    {
      label: "tool:calculate_freight_density_class",
      req: {
        jsonrpc: "2.0",
        id: 17,
        method: "tools/call",
        params: {
          name: "calculate_freight_density_class",
          arguments: {
            pallets: [
              { lengthInches: 48, widthInches: 40, heightInches: 48, weightPounds: 640, quantity: 2 },
              { lengthInches: 48, widthInches: 40, heightInches: 36, weightPounds: 480, quantity: 1 },
            ],
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.totalPieces === 3 &&
        r.result.structuredContent?.totalWeightPounds === 1760 &&
        r.result.structuredContent?.totalCubicFeet === 146.6667 &&
        r.result.structuredContent?.overallDensityPcf === 12 &&
        r.result.structuredContent?.referenceNmfcClass === "85" &&
        r.result.structuredContent.citations.includes("https://exspeedite.com/ltl"),
    },
    {
      label: "tool:calculate_canada_us_ifta_conversion",
      req: {
        jsonrpc: "2.0",
        id: 18,
        method: "tools/call",
        params: {
          name: "calculate_canada_us_ifta_conversion",
          arguments: {
            distance: 1000,
            distance_unit: "miles",
            fuel: 150,
            fuel_unit: "gallons",
            origin_jurisdiction: "MI",
            destination_jurisdiction: "ON",
            cad_per_usd: 1.38,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.converted?.kilometres === 1609.344 &&
        r.result.structuredContent?.converted?.litres === 567.8118,
    },
    {
      label: "tool:calculate_cross_border_fx_margin",
      req: {
        jsonrpc: "2.0",
        id: 19,
        method: "tools/call",
        params: {
          name: "calculate_cross_border_fx_margin",
          arguments: {
            revenue_amount: 3500,
            revenue_currency: "USD",
            carrier_pay_amount: 3800,
            carrier_pay_currency: "CAD",
            cad_per_usd: 1.38,
            fx_spread_pct: 1.5,
            customs_fee_usd: 75,
            border_wait_hours: 2,
            detention_rate_usd_per_hr: 85,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.crossCurrencyMismatch === true &&
        r.result.structuredContent?.borderDwellCostUsd === 170,
    },
    {
      label: "tool:lookup_us_canada_border_gateways",
      req: {
        jsonrpc: "2.0",
        id: 20,
        method: "tools/call",
        params: {
          name: "lookup_us_canada_border_gateways",
          arguments: { query: "Detroit 401", type: "truck_crossing" },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.totalCatalogGateways === 16 &&
        r.result.structuredContent?.gateways?.[0]?.id === "detroit-windsor",
    },
    {
      label: "tool:calculate_edi_van_fee_savings",
      req: {
        jsonrpc: "2.0",
        id: 21,
        method: "tools/call",
        params: {
          name: "calculate_edi_van_fee_savings",
          arguments: {
            monthly_edi_transactions: 2000,
            avg_fee_per_transaction_usd: 0.45,
            monthly_van_base_fee_usd: 250,
            trading_partners: 8,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.monthly_van_spend_usd === 1150 &&
        r.result.structuredContent?.annual_van_savings_usd === 13800 &&
        r.result.structuredContent?.five_year_van_savings_usd === 69000 &&
        r.result.structuredContent?.estimated_annual_transactions === 24000,
    },
    {
      label: "tool:calculate_check_call_labor_savings",
      req: {
        jsonrpc: "2.0",
        id: 22,
        method: "tools/call",
        params: {
          name: "calculate_check_call_labor_savings",
          arguments: {
            monthly_brokered_or_outside_loads: 500,
            avg_check_calls_per_load: 4,
            minutes_per_check_call: 6,
            dispatcher_loaded_hourly_usd: 32,
            checkpoint_adoption_pct: 90,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.monthly_check_calls_eliminated === 1800 &&
        r.result.structuredContent?.monthly_hours_saved === 180 &&
        r.result.structuredContent?.annual_hours_saved === 2160 &&
        r.result.structuredContent?.annual_labor_savings_usd === 69120 &&
        r.result.structuredContent?.fte_equivalents_freed === 1.04,
    },
    {
      label: "tool:calculate_reefer_pre_cool_and_lumper_recovery",
      req: {
        jsonrpc: "2.0",
        id: 23,
        method: "tools/call",
        params: {
          name: "calculate_reefer_pre_cool_and_lumper_recovery",
          arguments: {
            monthly_reefer_loads: 200,
            pre_cool_fee_usd: 65,
            unbilled_pre_cool_pct: 35,
            detention_incident_pct: 22,
            avg_billable_detention_hours: 2.5,
            detention_rate_usd_per_hr: 85,
            avg_unrecovered_lumper_leakage_per_load_usd: 18,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.monthly_precool_recovery_usd === 4550 &&
        r.result.structuredContent?.annual_precool_recovery_usd === 54600 &&
        r.result.structuredContent?.monthly_detention_recovery_usd === 9350 &&
        r.result.structuredContent?.annual_detention_recovery_usd === 112200 &&
        r.result.structuredContent?.monthly_lumper_recovery_usd === 3600 &&
        r.result.structuredContent?.annual_lumper_recovery_usd === 43200 &&
        r.result.structuredContent?.monthly_total_reefer_margin_recovery_usd === 17500 &&
        r.result.structuredContent?.annual_total_reefer_margin_recovery_usd === 210000,
    },
    {
      label: "tool:explore_exspeedite_capabilities",
      req: {
        jsonrpc: "2.0",
        id: 24,
        method: "tools/call",
        params: {
          name: "explore_exspeedite_capabilities",
          arguments: { role: "hybrid", keyword: "CheckPoint" },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.totalCoreSuites === 9 &&
        r.result.structuredContent?.matchedSuitesCount >= 1 &&
        r.result.structuredContent?.interactiveBrowserSandboxes?.length === 5 &&
        r.result.structuredContent?.narratedVideoWalkthroughs?.videos?.length === 6,
    },
    {
      label: "tool:calculate_scale_ticket_unit_rating",
      req: {
        jsonrpc: "2.0",
        id: 25,
        method: "tools/call",
        params: {
          name: "calculate_scale_ticket_unit_rating",
          arguments: {
            gross_lbs: 81400,
            tare_lbs: 29800,
            commodity: "corn",
            billing_unit: "bushel",
            customer_rate_per_unit: 0.42,
            carrier_rate_per_unit: 0.34,
            dockage_lbs: 950,
            ignore_dockage: true,
            heavy_haul_permit: false,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.weights?.net_hauled_lbs === 51600 &&
        r.result.structuredContent?.dockage_protection?.enabled === true &&
        r.result.structuredContent?.dot_overweight_advisory?.advisory_flagged === true &&
        r.result.structuredContent?.dot_overweight_advisory?.blocks_billing === false &&
        r.result.structuredContent?.four_way_sync_targets?.length === 4,
    },
    {
      label: "tool:evaluate_tms_voice_tier_policy",
      req: {
        jsonrpc: "2.0",
        id: 26,
        method: "tools/call",
        params: {
          name: "evaluate_tms_voice_tier_policy",
          arguments: {
            action_category: "operational_commit",
            portal_role: "office_staff",
            global_voice_enabled: true,
            office_voice_enabled: true,
            user_voice_enabled: true,
            office_safety_rung: 2,
            cross_office_target: false,
            assigned_to_target_office: true,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.voice_execution_allowed === true &&
        r.result.structuredContent?.commit_confirm_card_required === true &&
        r.result.structuredContent?.one_click_undo_available === true &&
        r.result.structuredContent?.hard_human_click_gate_required === false,
    },
    {
      label: "tool:audit_freight_margin_and_detention_shield",
      req: {
        jsonrpc: "2.0",
        id: 27,
        method: "tools/call",
        params: {
          name: "audit_freight_margin_and_detention_shield",
          arguments: {
            customer_linehaul: 1850,
            customer_fsc: 0,
            customer_accessorials: 0,
            carrier_total_pay: 1720,
            office_margin_floor_pct: 12,
            fsc_required: true,
            checkpoint_arrival_iso: "2026-12-08T08:00:00Z",
            checkpoint_departure_iso: "2026-12-08T12:30:00Z",
            free_time_hours: 2,
            detention_rate_per_hour: 75,
            detention_already_billed: false,
            auto_approve_hold_enabled: true,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.reconciliation_pill === "FLAG" &&
        r.result.structuredContent?.auto_approve_held === true &&
        r.result.structuredContent?.alert_codes?.includes("UNBILLED_DETENTION_LEAK") &&
        r.result.structuredContent?.checkpoint_detention_audit?.recoverable_detention_revenue_usd === 187.5,
    },
    {
      label: "tool:score_carrier_onboarding_fraud_risk",
      req: {
        jsonrpc: "2.0",
        id: 28,
        method: "tools/call",
        params: {
          name: "score_carrier_onboarding_fraud_risk",
          arguments: {
            authority_active: true,
            authority_age_days: 45,
            auto_liability_usd: 1000000,
            cargo_coverage_usd: 100000,
            coi_days_until_expiry: 15,
            cert_holder_matches_broker: false,
            email_domain_is_free_webmail: true,
            factoring_noa_present: true,
            factoring_noa_matches_remit: false,
            w9_or_w8bene_signed: true,
            master_agreement_esigned: true,
          },
        },
      },
      assert: (r) =>
        r?.result?.isError === false &&
        r.result.structuredContent?.risk_band === "CRITICAL" &&
        r.result.structuredContent?.write_back_ready === false &&
        r.result.structuredContent?.compliance_checklist?.length === 10 &&
        r.result.structuredContent?.recommended_actions?.includes("1-Click Verify COI With Insurance Agent"),
    },
  ];

  let passed = 0;
  for (const tc of cases) {
    const resp = await handleJsonRpcMessage(tc.req, deps);
    if (!tc.assert(resp)) {
      console.error(`FAIL [${tc.label}]:`, JSON.stringify(resp));
      process.exit(1);
    }
    passed++;
  }
  console.log(
    `EXSPEEDITE Freight MCP v1.5.0 self-test PASSED: ${passed}/${cases.length} checks (${MCP_TOOLS.length} tools, ${MCP_PROMPTS.length} prompts, ${MCP_RESOURCES.length} resources).`
  );
}

function startStdioServer() {
  let buffer = "";
  const deps = { lookupCarrier: lookupCarrierPublic };

  async function processMessage(raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        }) + "\n"
      );
      return;
    }
    const resp = await handleJsonRpcMessage(msg, deps);
    if (resp !== null) {
      process.stdout.write(JSON.stringify(resp) + "\n");
    }
  }

  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => {
    buffer += chunk;
    while (true) {
      if (buffer.startsWith("Content-Length:")) {
        const headerEnd = buffer.indexOf("\r\n\r\n");
        if (headerEnd === -1) break;
        const header = buffer.slice(0, headerEnd);
        const match = header.match(/Content-Length:\s*(\d+)/i);
        if (!match) {
          buffer = buffer.slice(headerEnd + 4);
          continue;
        }
        const len = parseInt(match[1], 10);
        const total = headerEnd + 4 + len;
        if (Buffer.byteLength(buffer, "utf8") < total) break;
        const body = buffer.slice(headerEnd + 4, total);
        buffer = buffer.slice(total);
        void processMessage(body);
      } else {
        const nl = buffer.indexOf("\n");
        if (nl === -1) break;
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (line) void processMessage(line);
      }
    }
  });
}

if (process.argv.includes("--self-test")) {
  await runSelfTest();
} else {
  startStdioServer();
}
