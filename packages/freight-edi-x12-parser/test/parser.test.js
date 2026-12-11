import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  detectDelimiters,
  tokenizeX12,
  parseFreightX12,
  validateFreightX12,
  lookupCode,
  TRANSACTION_SETS,
} from "../src/index.js";

function makeIsa(elem = "*", term = "~", sub = ":", ctrl = "000000101") {
  const fields = [
    "ISA",
    "00",
    "          ",
    "00",
    "          ",
    "02",
    "EXSP           ",
    "ZZ",
    "SHIPPER01      ",
    "261205",
    "1430",
    "U",
    "00401",
    ctrl,
    "0",
    "P",
    sub,
  ];
  return fields.join(elem) + term;
}

describe("@exspeedite/freight-edi-x12-parser — Delimiter Detection", () => {
  it("auto-detects standard '*' and '~' delimiters from 106-char ISA", () => {
    const raw = makeIsa("*", "~", ":") + "GS*SM*EXSP*SHIPPER01*20261205*1430*1*X*004010~";
    const d = detectDelimiters(raw);
    assert.equal(d.elementSeparator, "*");
    assert.equal(d.segmentTerminator, "~");
    assert.equal(d.subElementSeparator, ":");
    assert.equal(d.detectedFrom, "ISA");
  });

  it("auto-detects non-standard '|' and '^' delimiters from 106-char ISA", () => {
    const raw = [
      makeIsa("|", "^", ">", "000000202"),
      "GS|GF|EXSP|SHIPPER01|20261205|1435|202|X|004010^",
      "ST|990|0001^",
      "B1|EXSP|LOAD5501|20261205|A^",
      "SE|3|0001^",
      "GE|1|202^",
      "IEA|1|000000202^",
    ].join("");
    const parsed = parseFreightX12(raw);
    assert.equal(parsed.delimiters.elementSeparator, "|");
    assert.equal(parsed.delimiters.segmentTerminator, "^");
    assert.equal(parsed.delimiters.subElementSeparator, ">");
    assert.equal(parsed.valid, true);
    assert.equal(parsed.transactions[0].header.actionCode, "A");
  });

  it("detects unwrapped ST...SE snippet delimiters cleanly", () => {
    const snippet = "ST*990*0001~\nB1*EXSP*LOAD100*20261205*D~\nSE*3*0001~";
    const parsed = parseFreightX12(snippet);
    assert.equal(parsed.delimiters.detectedFrom, "snippet");
    assert.equal(parsed.valid, true);
    assert.equal(parsed.transactions[0].header.actionCode, "D");
    assert.equal(parsed.transactions[0].header.actionLabel, "Declined");
  });
});

describe("EDI 204 — Motor Carrier Load Tender", () => {
  const sample204 = [
    makeIsa("*", "~", ":", "000000204"),
    "GS*SM*SHIPPER01*EXSP*20261205*0800*204*X*004010~",
    "ST*204*0001~",
    "B2**EXSP**LOAD20499*L*PP~",
    "B2A*00*LT~",
    "L11*PO-77412*PO~",
    "L11*BOL-99011*BM~",
    "PLD*24~",
    "S5*1*LD*42000*L*24*PLT~",
    "G62*10*20261206*I*0800*CT~",
    "N1*SH*NORTHSTAR MANUFACTURING*92*MSP01~",
    "N3*1200 INDUSTRIAL BLVD~",
    "N4*MINNEAPOLIS*MN*55415*US~",
    "L11*PU-4410*PU~",
    "S5*2*UL*42000*L*24*PLT~",
    "G62*54*20261207*K*1600*CT~",
    "N1*CN*MIDWEST DISTRIBUTION HUB*92*ORD04~",
    "N3*8400 LOGISTICS PKWY~",
    "N4*JOLIET*IL*60433*US~",
    "SE*18*0001~",
    "GE*1*204~",
    "IEA*1*000000204~",
  ].join("\n");

  it("parses envelope, B2, B2A, multi-stop S5 loops, N1/N3/N4 addresses, G62 dates, and L11 refs", () => {
    const res = parseFreightX12(sample204);
    assert.equal(res.valid, true, res.errors.join("; "));
    assert.equal(res.envelope.isa.senderId, "EXSP");
    assert.equal(res.envelope.gs.functionalIdCode, "SM");
    assert.equal(res.transactionCount, 1);

    const tx = res.transactions[0];
    assert.equal(tx.transactionSet, "204");
    assert.equal(tx.header.scac, "EXSP");
    assert.equal(tx.header.shipmentId, "LOAD20499");
    assert.equal(tx.header.paymentMethod, "PP");
    assert.equal(tx.header.tenderAction.purposeCode, "00");
    assert.equal(tx.header.tenderAction.label, "Original");
    assert.equal(tx.header.pallets, 24);

    assert.equal(tx.stops.length, 2);
    assert.equal(tx.stops[0].reasonCode, "LD");
    assert.equal(tx.stops[0].weight, 42000);
    assert.equal(tx.stops[0].party.name, "NORTHSTAR MANUFACTURING");
    assert.equal(tx.stops[0].party.city, "MINNEAPOLIS");
    assert.equal(tx.stops[0].party.state, "MN");
    assert.equal(tx.stops[0].dates[0].date, "20261206");
    assert.equal(tx.stops[1].reasonCode, "UL");
    assert.equal(tx.stops[1].party.city, "JOLIET");
    assert.equal(tx.references.length, 3);
    assert.equal(tx.references[0].qualifier, "PO");
    assert.equal(tx.references[1].qualifier, "BM");
    assert.equal(tx.references[2].stopSequence, 1);
  });

  it("decodes B2A 04 (Update) and B2A 01 (Cancellation) tender actions", () => {
    const update204 = "ST*204*0002~B2**EXSP**LOAD20499**PP~B2A*04~S5*1*LD~SE*5*0002~";
    const cancel204 = "ST*204*0003~B2**EXSP**LOAD20499**PP~B2A*01~S5*1*LD~SE*5*0003~";
    const u = parseFreightX12(update204);
    const c = parseFreightX12(cancel204);
    assert.equal(u.valid, true);
    assert.equal(u.transactions[0].header.tenderAction.label, "Change / Update");
    assert.equal(c.valid, true);
    assert.equal(c.transactions[0].header.tenderAction.label, "Cancellation");
  });
});

describe("EDI 990 — Response to a Load Tender", () => {
  it("parses valid EDI 990 Accept and Decline payloads", () => {
    const accept990 = [
      makeIsa("*", "~", ":", "000000990"),
      "GS*GF*EXSP*SHIPPER01*20261205*0815*990*X*004010~",
      "ST*990*0001~",
      "B1*EXSP*LOAD20499*20261205*A~",
      "L11*CONF-8821*CN~",
      "SE*4*0001~",
      "GE*1*990~",
      "IEA*1*000000990~",
    ].join("\n");
    const res = parseFreightX12(accept990);
    assert.equal(res.valid, true, res.errors.join("; "));
    const tx = res.transactions[0];
    assert.equal(tx.transactionSet, "990");
    assert.equal(tx.header.scac, "EXSP");
    assert.equal(tx.header.shipmentId, "LOAD20499");
    assert.equal(tx.header.actionCode, "A");
    assert.equal(tx.header.actionLabel, "Accepted");
    assert.equal(tx.references[0].value, "CONF-8821");
  });
});

describe("EDI 214 — Transportation Carrier Shipment Status Message", () => {
  it("extracts multiple AT7 milestones with status & reason codes, MS1 location, MS2 equipment, and AT8 weight", () => {
    const sample214 = [
      makeIsa("*", "~", ":", "000000214"),
      "GS*QM*EXSP*SHIPPER01*20261206*1530*214*X*004010~",
      "ST*214*0001~",
      "B10*PRO90412*LOAD20499*EXSP~",
      "L11*BOL-99011*BM~",
      "LX*1~",
      "AT7*X3*NS***20261206*0750*CT~",
      "MS1*MINNEAPOLIS*MN*US~",
      "MS2*EXSP*TRL53104*TL~",
      "AT8*G*L*42000*24~",
      "LX*2~",
      "AT7*X6*AM***20261206*1345*CT~",
      "MS1*MADISON*WI*US~",
      "LX*3~",
      "AT7*D1*NS***20261207*1510*CT~",
      "MS1*JOLIET*IL*US~",
      "SE*15*0001~",
      "GE*1*214~",
      "IEA*1*000000214~",
    ].join("\n");

    const res = parseFreightX12(sample214);
    assert.equal(res.valid, true, res.errors.join("; "));
    const tx = res.transactions[0];
    assert.equal(tx.header.referenceId, "PRO90412");
    assert.equal(tx.header.shipmentId, "LOAD20499");
    assert.equal(tx.header.statusEvents.length, 3);

    const [ev1, ev2, ev3] = tx.header.statusEvents;
    assert.equal(ev1.statusCode, "X3");
    assert.equal(ev1.reasonCode, "NS");
    assert.equal(ev1.reasonDescription, "Normal Status");
    assert.equal(ev1.location.city, "MINNEAPOLIS");
    assert.equal(ev1.equipment.equipmentNumber, "TRL53104");
    assert.equal(ev1.quantity.weight, 42000);

    assert.equal(ev2.statusCode, "X6");
    assert.equal(ev2.reasonCode, "AM");
    assert.equal(ev2.reasonDescription, "Weather Delay");
    assert.equal(ev2.location.state, "WI");

    assert.equal(ev3.statusCode, "D1");
    assert.equal(ev3.statusLabel, "Completed Unloading at Delivery Location");
    assert.equal(ev3.location.city, "JOLIET");
  });
});

describe("EDI 210 — Motor Carrier Freight Details and Invoice", () => {
  it("parses B3 invoice net amount (implied cents), LX/L0/L1/L7 line items, and L3 totals", () => {
    const sample210 = [
      makeIsa("*", "~", ":", "000000210"),
      "GS*IM*EXSP*SHIPPER01*20261208*0900*210*X*004010~",
      "ST*210*0001~",
      "B3**INV-2026-4410*LOAD20499*PP*L*20261208*187550*00*20261207**EXSP~",
      "L11*BOL-99011*BM~",
      "N1*BT*NORTHSTAR ACCOUNTS PAYABLE~",
      "N4*MINNEAPOLIS*MN*55415*US~",
      "LX*1~",
      "L0*1***42000*G***24*PLT~",
      "L1*1*1500.00*FR*150000****400****LINEHAUL~",
      "L7*1******70~",
      "LX*2~",
      "L1*2*375.50*FS*37550****FUE****FUEL SURCHARGE~",
      "L3*42000*G***187550******24~",
      "SE*13*0001~",
      "GE*1*210~",
      "IEA*1*000000210~",
    ].join("\n");

    const res = parseFreightX12(sample210);
    assert.equal(res.valid, true, res.errors.join("; "));
    const tx = res.transactions[0];
    assert.equal(tx.header.invoiceNumber, "INV-2026-4410");
    assert.equal(tx.header.netAmountCents, 187550);
    assert.equal(tx.header.netAmountUsd, 1875.5);
    assert.equal(tx.header.scac, "EXSP");
    assert.equal(tx.header.lineItems.length, 2);
    assert.equal(tx.header.lineItems[0].chargeUsd, 1500);
    assert.equal(tx.header.lineItems[0].freightClass, "70");
    assert.equal(tx.header.lineItems[1].chargeCode, "FUE");
    assert.equal(tx.header.lineItems[1].chargeUsd, 375.5);
    assert.equal(tx.header.totals.totalChargeUsd, 1875.5);
    assert.equal(tx.parties[0].entityCode, "BT");
  });
});

describe("EDI 997 — Functional Acknowledgment", () => {
  it("parses AK9 Rejected (R) with AK2/AK3/AK4/AK5 syntax error details and guarantees isLoadAcceptance=false", () => {
    const sample997 = [
      makeIsa("*", "~", ":", "000000997"),
      "GS*FA*SHIPPER01*EXSP*20261208*0905*997*X*004010~",
      "ST*997*0001~",
      "AK1*IM*210~",
      "AK2*210*0001~",
      "AK3*B3*2**8~",
      "AK4*7*193*1*BADAMT~",
      "AK5*R~",
      "AK9*R*1*1*0~",
      "SE*8*0001~",
      "GE*1*997~",
      "IEA*1*000000997~",
    ].join("\n");

    const res = parseFreightX12(sample997);
    assert.equal(res.valid, true, res.errors.join("; "));
    const tx = res.transactions[0];
    assert.equal(tx.header.functionalGroup.functionalIdCode, "IM");
    assert.equal(tx.header.acknowledgment.ackCode, "R");
    assert.equal(tx.header.acknowledgment.isLoadAcceptance, false);
    assert.equal(tx.header.acknowledgment.routesToExceptionQueue, true);
    assert.equal(tx.header.acknowledgment.acceptedCount, 0);
    assert.equal(tx.header.transactionResponses.length, 1);
    assert.equal(tx.header.transactionResponses[0].segmentErrors[0].segmentId, "B3");
    assert.equal(tx.header.transactionResponses[0].segmentErrors[0].elementErrors[0].badDataCopy, "BADAMT");
  });

  it("parses AK9 Accepted (A) with routesToExceptionQueue=false and isLoadAcceptance=false", () => {
    const ok997 = "ST*997*0001~AK1*SM*204~AK9*A*1*1*1~SE*4*0001~";
    const res = parseFreightX12(ok997);
    assert.equal(res.valid, true);
    assert.equal(res.transactions[0].header.acknowledgment.ackCode, "A");
    assert.equal(res.transactions[0].header.acknowledgment.routesToExceptionQueue, false);
    assert.equal(res.transactions[0].header.acknowledgment.isLoadAcceptance, false);
  });
});

describe("EDI 322 — Terminal Operations & Intermodal Ramp Activity", () => {
  it("parses Q5 container status, N7 equipment/container ID, and R4 port/ramp details", () => {
    const sample322 = [
      makeIsa("*", "~", ":", "000000322"),
      "GS*SO*RAILRAMP*EXSP*20261205*1120*322*X*004010~",
      "ST*322*0001~",
      "Q5*RL*20261205*1100*CT**JOLIET*IL*US~",
      "N7*MSCU*482910*44000*G***********4000*******CN~",
      "L11*MBL-884120*MB~",
      "R4*D*UN*USJOT*JOLIET INTERMODAL*US*LPCRAMP**IL~",
      "SE*6*0001~",
      "GE*1*322~",
      "IEA*1*000000322~",
    ].join("\n");

    const res = parseFreightX12(sample322);
    assert.equal(res.valid, true, res.errors.join("; "));
    const tx = res.transactions[0];
    assert.equal(tx.header.terminalStatus.statusCode, "RL");
    assert.equal(tx.header.terminalStatus.label, "Rail Arrival / Released");
    assert.equal(tx.header.terminalStatus.city, "JOLIET");
    assert.equal(tx.header.equipment.containerId, "MSCU482910");
    assert.equal(tx.header.equipment.length, 4000);
    assert.equal(tx.header.ports[0].locationId, "USJOT");
    assert.equal(tx.header.ports[0].portName, "JOLIET INTERMODAL");
  });
});

describe("Multi-Transaction Batch & Validation Error Detection", () => {
  it("parses multiple ST...SE transactions within one interchange", () => {
    const batch = [
      makeIsa("*", "~", ":", "000000777"),
      "GS*GF*EXSP*SHIPPER01*20261205*1000*777*X*004010~",
      "ST*990*0001~B1*EXSP*LOAD1*20261205*A~SE*3*0001~",
      "ST*990*0002~B1*EXSP*LOAD2*20261205*D~SE*3*0002~",
      "GE*2*777~",
      "IEA*1*000000777~",
    ].join("\n");
    const res = parseFreightX12(batch);
    assert.equal(res.valid, true, res.errors.join("; "));
    assert.equal(res.transactionCount, 2);
    assert.equal(res.transactions[0].header.actionCode, "A");
    assert.equal(res.transactions[1].header.actionCode, "D");
  });

  it("flags SE01 segment count mismatch, ST02/SE02 mismatch, ISA13/IEA02 mismatch, and missing required segments", () => {
    const broken204 = [
      makeIsa("*", "~", ":", "000000111"),
      "GS*SM*SHIPPER01*EXSP*20261205*1000*111*X*004010~",
      "ST*204*0001~",
      "B2**EXSP**LOAD999**PP~",
      "SE*99*0002~",
      "GE*1*111~",
      "IEA*1*000000999~",
    ].join("\n");

    const check = validateFreightX12(broken204);
    assert.equal(check.valid, false);
    assert.ok(check.errors.some((e) => e.includes("ISA13='000000111'")));
    assert.ok(check.errors.some((e) => e.includes("missing required segment 'B2A'")));
    assert.ok(check.errors.some((e) => e.includes("missing required segment 'S5'")));
    assert.ok(check.errors.some((e) => e.includes("SE01 segment count (99)")));
    assert.ok(check.errors.some((e) => e.includes("ST02='0001' vs SE02='0002'")));
  });

  it("handles empty input and lookupCode cleanly across all 6 transaction sets", () => {
    assert.equal(validateFreightX12("").valid, false);
    assert.equal(Object.keys(TRANSACTION_SETS).length, 6);
    assert.equal(lookupCode("AT7", "d1").label, "Completed Unloading at Delivery Location");
    assert.equal(lookupCode("AT7_REASON", "B6"), "Driver Detention / Loading or Unloading Delay");
    assert.equal(lookupCode("AK9", "R").routesToExceptionQueue, true);
    assert.equal(lookupCode("Q5", "OA").label, "Out-Gate");
    assert.equal(lookupCode("UNKNOWN_CAT", "X"), null);
    assert.equal(tokenizeX12("ST*990*0001~B1*EXSP*L1*20261205*A~SE*3*0001~").segments.length, 3);
  });
});
