/**
 * @exspeedite/freight-edi-x12-parser
 * Zero-dependency ANSI ASC X12 Freight EDI Parser & Validator (204, 990, 214, 210, 997, 322)
 * Node.js 18+ and Browser ES Module compatible.
 *
 * Canonical Reference: https://exspeedite.com/edi
 * Live Browser Inspector: https://exspeedite.com/edi-segment-check
 * Freight MCP Server: https://exspeedite.com/freight-mcp-server
 * Developer Hub: https://exspeedite.com/developers
 */

import {
  TRANSACTION_SETS,
  SEGMENT_DICTIONARY,
  B2A_PURPOSE_CODES,
  B1_ACTION_CODES,
  AT7_STATUS_CODES,
  AT7_REASON_CODES,
  AK9_ACK_CODES,
  AK5_ACK_CODES,
  STOP_REASON_CODES,
  PARTY_ENTITY_CODES,
  REFERENCE_QUALIFIERS,
  Q5_STATUS_CODES,
  G62_DATE_QUALIFIERS,
  PAYMENT_METHOD_CODES,
} from "./codes.js";

export * from "./codes.js";

/**
 * Auto-detects ANSI ASC X12 delimiters from the fixed-width 106-character ISA segment
 * or falls back cleanly for unwrapped ST...SE transaction snippets.
 *
 * @param {string} raw
 * @param {{ elementSeparator?: string, segmentTerminator?: string, subElementSeparator?: string }} [overrides]
 */
export function detectDelimiters(raw, overrides = {}) {
  if (typeof raw !== "string") {
    throw new TypeError("EDI input must be a string.");
  }

  const cleaned = raw.replace(/^\uFEFF/, "").trimStart();
  let elementSeparator = overrides.elementSeparator || "*";
  let segmentTerminator = overrides.segmentTerminator || "~";
  let subElementSeparator = overrides.subElementSeparator || ":";
  let repetitionSeparator = "^";
  let detectedFrom = "default";

  if (cleaned.startsWith("ISA") && cleaned.length >= 106) {
    const isaElemSep = cleaned[3];
    if (!overrides.elementSeparator) {
      elementSeparator = isaElemSep;
    }
    // ISA11 is repetition separator (X12 4020+) or 'U' (4010); ISA16 is sub-element separator at index 104
    const isaParts = cleaned.slice(0, 106).split(isaElemSep);
    if (isaParts.length >= 17) {
      if (isaParts[11] && isaParts[11].length === 1 && isaParts[11] !== "U") {
        repetitionSeparator = isaParts[11];
      }
      const isa16AndTerm = isaParts[16];
      if (!overrides.subElementSeparator && isa16AndTerm.length >= 1) {
        subElementSeparator = isa16AndTerm[0];
      }
      if (!overrides.segmentTerminator) {
        if (isa16AndTerm.length >= 2) {
          segmentTerminator = isa16AndTerm[1];
        } else if (cleaned.length > 105) {
          segmentTerminator = cleaned[105];
        }
      }
      detectedFrom = "ISA";
    } else if (cleaned.length >= 106) {
      // Standard fixed-width ISA positions: 3 = elemSep, 104 = subElemSep, 105 = segTerm
      if (!overrides.subElementSeparator) subElementSeparator = cleaned[104];
      if (!overrides.segmentTerminator) segmentTerminator = cleaned[105];
      detectedFrom = "ISA-fixed";
    }
  } else if (cleaned.startsWith("ISA")) {
    // Short/non-padded ISA (common in pasted browser samples): infer element separator from char 3
    const isaElemSep = cleaned[3];
    if (isaElemSep && !/[A-Za-z0-9]/.test(isaElemSep)) {
      if (!overrides.elementSeparator) elementSeparator = isaElemSep;
      const tildeIdx = cleaned.indexOf("~");
      if (!overrides.segmentTerminator) {
        if (tildeIdx !== -1) {
          segmentTerminator = "~";
        } else if (cleaned.includes("\n")) {
          segmentTerminator = "\n";
        }
      }
      detectedFrom = "ISA-relaxed";
    }
  } else if (/^[A-Z0-9]{2,3}[^A-Za-z0-9\s]/.test(cleaned)) {
    // Unwrapped ST*204*0001~ snippet
    const match = cleaned.match(/^([A-Z0-9]{2,3})([^A-Za-z0-9\s])/);
    if (match && !overrides.elementSeparator) {
      elementSeparator = match[2];
    }
    if (!overrides.segmentTerminator) {
      if (cleaned.includes("~")) {
        segmentTerminator = "~";
      } else if (cleaned.includes("\n")) {
        segmentTerminator = "\n";
      }
    }
    detectedFrom = "snippet";
  }

  return {
    elementSeparator,
    segmentTerminator,
    subElementSeparator,
    repetitionSeparator,
    detectedFrom,
  };
}

/**
 * Tokenizes a raw ANSI ASC X12 string into normalized segments.
 *
 * @param {string} raw
 * @param {{ elementSeparator?: string, segmentTerminator?: string, subElementSeparator?: string }} [options]
 */
export function tokenizeX12(raw, options = {}) {
  const delimiters = detectDelimiters(raw, options);
  const cleaned = raw.replace(/^\uFEFF/, "");

  let rawSegments;
  if (delimiters.segmentTerminator === "\n" || delimiters.segmentTerminator === "\r") {
    rawSegments = cleaned.split(/\r?\n/);
  } else {
    rawSegments = cleaned.split(delimiters.segmentTerminator);
  }

  const segments = [];
  for (let i = 0; i < rawSegments.length; i++) {
    const trimmed = rawSegments[i].replace(/^[\r\n\s]+|[\r\n\s]+$/g, "");
    if (!trimmed) continue;
    const parts = trimmed.split(delimiters.elementSeparator);
    const id = (parts[0] || "").trim().toUpperCase();
    if (!id) continue;
    segments.push({
      index: segments.length + 1,
      id,
      elements: parts.slice(1),
      raw: trimmed,
    });
  }

  return { delimiters, segments };
}

function getEl(seg, pos) {
  if (!seg || !Array.isArray(seg.elements)) return "";
  return (seg.elements[pos - 1] ?? "").trim();
}

function parseImpliedCents(val) {
  if (!val) return { cents: null, usd: null };
  const trimmed = String(val).trim();
  if (/^-?\d+\.\d+$/.test(trimmed)) {
    const usd = Number(trimmed);
    return { cents: Math.round(usd * 100), usd: Number(usd.toFixed(2)) };
  }
  if (/^-?\d+$/.test(trimmed)) {
    const cents = parseInt(trimmed, 10);
    return { cents, usd: Number((cents / 100).toFixed(2)) };
  }
  return { cents: null, usd: null };
}

function parseNumberOrNull(val) {
  if (val === undefined || val === null || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function extractPartiesAndStops(txSegments) {
  const stops = [];
  const topLevelParties = [];
  const references = [];
  let currentStop = null;
  let currentParty = null;

  for (const seg of txSegments) {
    if (seg.id === "S5") {
      currentParty = null;
      const reasonCode = getEl(seg, 2);
      currentStop = {
        stopSequence: parseNumberOrNull(getEl(seg, 1)),
        reasonCode: reasonCode || null,
        reasonDescription: STOP_REASON_CODES[reasonCode] || null,
        weight: parseNumberOrNull(getEl(seg, 3)),
        weightUnit: getEl(seg, 4) || null,
        pieces: parseNumberOrNull(getEl(seg, 5)),
        packaging: getEl(seg, 6) || null,
        volume: parseNumberOrNull(getEl(seg, 7)),
        volumeUnit: getEl(seg, 8) || null,
        dates: [],
        party: null,
        references: [],
        notes: [],
      };
      stops.push(currentStop);
      continue;
    }

    if (seg.id === "N1") {
      const entityCode = getEl(seg, 1);
      currentParty = {
        entityCode: entityCode || null,
        entityDescription: PARTY_ENTITY_CODES[entityCode] || null,
        name: getEl(seg, 2) || null,
        idQualifier: getEl(seg, 3) || null,
        idCode: getEl(seg, 4) || null,
        addressLines: [],
        city: null,
        state: null,
        postalCode: null,
        country: null,
      };
      if (currentStop) {
        currentStop.party = currentParty;
      } else {
        topLevelParties.push(currentParty);
      }
      continue;
    }

    if (seg.id === "N3" && currentParty) {
      const line1 = getEl(seg, 1);
      const line2 = getEl(seg, 2);
      if (line1) currentParty.addressLines.push(line1);
      if (line2) currentParty.addressLines.push(line2);
      continue;
    }

    if (seg.id === "N4" && currentParty) {
      currentParty.city = getEl(seg, 1) || null;
      currentParty.state = getEl(seg, 2) || null;
      currentParty.postalCode = getEl(seg, 3) || null;
      currentParty.country = getEl(seg, 4) || null;
      continue;
    }

    if (seg.id === "G62") {
      const dateQualifier = getEl(seg, 1);
      const entry = {
        dateQualifier: dateQualifier || null,
        dateQualifierDescription: G62_DATE_QUALIFIERS[dateQualifier] || null,
        date: getEl(seg, 2) || null,
        timeQualifier: getEl(seg, 3) || null,
        time: getEl(seg, 4) || null,
        timeZone: getEl(seg, 5) || null,
      };
      if (currentStop) {
        currentStop.dates.push(entry);
      }
      continue;
    }

    if (seg.id === "L11") {
      const qualifier = getEl(seg, 2);
      const ref = {
        value: getEl(seg, 1) || null,
        qualifier: qualifier || null,
        qualifierDescription: REFERENCE_QUALIFIERS[qualifier] || null,
        description: getEl(seg, 3) || null,
        stopSequence: currentStop ? currentStop.stopSequence : null,
      };
      references.push(ref);
      if (currentStop) {
        currentStop.references.push(ref);
      }
      continue;
    }

    if (seg.id === "NTE" && currentStop) {
      const text = getEl(seg, 2) || getEl(seg, 1);
      if (text) currentStop.notes.push(text);
    }
  }

  return { stops, parties: topLevelParties, references };
}

function parseTransactionHeader(txSet, txSegments, errors, warnings) {
  const byId = (id) => txSegments.find((s) => s.id === id) || null;
  const allById = (id) => txSegments.filter((s) => s.id === id);

  if (txSet === "204") {
    const b2 = byId("B2");
    const b2a = byId("B2A");
    const pld = byId("PLD");
    const paymentCode = b2 ? getEl(b2, 6) : "";
    const purposeCode = b2a ? getEl(b2a, 1) : "";
    const purposeMeta = B2A_PURPOSE_CODES[purposeCode] || null;

    if (b2 && !getEl(b2, 4)) {
      errors.push("EDI 204 B204 (Shipment Identification Number) is missing.");
    }
    if (b2a && !purposeCode) {
      errors.push("EDI 204 B2A01 (Transaction Set Purpose Code) is missing.");
    } else if (purposeCode && !purposeMeta) {
      warnings.push(`EDI 204 B2A01 purpose code '${purposeCode}' is outside standard 00/01/04/05 freight actions.`);
    }

    return {
      scac: b2 ? getEl(b2, 2) || null : null,
      shipmentId: b2 ? getEl(b2, 4) || null : null,
      weightUnitCode: b2 ? getEl(b2, 5) || null : null,
      paymentMethod: paymentCode || null,
      paymentMethodDescription: PAYMENT_METHOD_CODES[paymentCode] || null,
      tenderAction: b2a
        ? {
            purposeCode: purposeCode || null,
            label: purposeMeta ? purposeMeta.label : null,
            description: purposeMeta ? purposeMeta.description : null,
            operationalAction: purposeMeta ? purposeMeta.operationalAction : null,
            applicationType: getEl(b2a, 2) || null,
          }
        : null,
      pallets: pld ? parseNumberOrNull(getEl(pld, 1)) : null,
    };
  }

  if (txSet === "990") {
    const b1 = byId("B1");
    const actionCode = b1 ? getEl(b1, 4).toUpperCase() : "";
    const actionMeta = B1_ACTION_CODES[actionCode] || null;

    if (b1 && !getEl(b1, 2)) {
      errors.push("EDI 990 B102 (Shipment Identification Number) is missing.");
    }
    if (b1 && !actionCode) {
      errors.push("EDI 990 B104 (Reservation Action Code: A=Accept, D=Decline) is missing.");
    } else if (actionCode && !actionMeta) {
      warnings.push(`EDI 990 B104 action code '${actionCode}' is not a standard A/D/B/E reservation action.`);
    }

    return {
      scac: b1 ? getEl(b1, 1) || null : null,
      shipmentId: b1 ? getEl(b1, 2) || null : null,
      date: b1 ? getEl(b1, 3) || null : null,
      actionCode: actionCode || null,
      actionLabel: actionMeta ? actionMeta.label : null,
      actionDescription: actionMeta ? actionMeta.description : null,
    };
  }

  if (txSet === "214") {
    const b10 = byId("B10");
    if (b10 && !getEl(b10, 1) && !getEl(b10, 2)) {
      errors.push("EDI 214 B10 requires a carrier reference number (B1001) or shipment ID (B1002).");
    }

    const statusEvents = [];
    let currentEvent = null;

    for (const seg of txSegments) {
      if (seg.id === "AT7") {
        const statusCode = getEl(seg, 1).toUpperCase();
        const reasonCode = getEl(seg, 2).toUpperCase();
        const appointmentStatusCode = getEl(seg, 3).toUpperCase();
        const appointmentReasonCode = getEl(seg, 4).toUpperCase();
        const statusMeta = AT7_STATUS_CODES[statusCode] || AT7_STATUS_CODES[appointmentStatusCode] || null;

        if (!statusCode && !appointmentStatusCode) {
          errors.push(`EDI 214 AT7 at segment #${seg.index} is missing both shipment status (AT701) and appointment status (AT703).`);
        }

        currentEvent = {
          segmentIndex: seg.index,
          statusCode: statusCode || null,
          statusLabel: statusMeta ? statusMeta.label : null,
          statusDescription: statusMeta ? statusMeta.description : null,
          reasonCode: reasonCode || null,
          reasonDescription: AT7_REASON_CODES[reasonCode] || null,
          appointmentStatusCode: appointmentStatusCode || null,
          appointmentReasonCode: appointmentReasonCode || null,
          appointmentReasonDescription: AT7_REASON_CODES[appointmentReasonCode] || null,
          date: getEl(seg, 5) || null,
          time: getEl(seg, 6) || null,
          timeZone: getEl(seg, 7) || null,
          location: null,
          equipment: null,
          quantity: null,
        };
        statusEvents.push(currentEvent);
      } else if (seg.id === "MS1" && currentEvent) {
        currentEvent.location = {
          city: getEl(seg, 1) || null,
          state: getEl(seg, 2) || null,
          country: getEl(seg, 3) || null,
          longitude: getEl(seg, 4) || null,
          latitude: getEl(seg, 5) || null,
        };
      } else if (seg.id === "MS2" && currentEvent) {
        currentEvent.equipment = {
          scac: getEl(seg, 1) || null,
          equipmentNumber: getEl(seg, 2) || null,
          equipmentType: getEl(seg, 3) || null,
        };
      } else if (seg.id === "AT8" && currentEvent) {
        currentEvent.quantity = {
          weightQualifier: getEl(seg, 1) || null,
          weightUnit: getEl(seg, 2) || null,
          weight: parseNumberOrNull(getEl(seg, 3)),
          ladingQuantity: parseNumberOrNull(getEl(seg, 4)),
        };
      }
    }

    return {
      referenceId: b10 ? getEl(b10, 1) || null : null,
      shipmentId: b10 ? getEl(b10, 2) || null : null,
      scac: b10 ? getEl(b10, 3) || null : null,
      statusEvents,
    };
  }

  if (txSet === "210") {
    const b3 = byId("B3");
    const l3 = byId("L3");
    const paymentCode = b3 ? getEl(b3, 4) : "";
    const netAmount = b3 ? parseImpliedCents(getEl(b3, 7)) : { cents: null, usd: null };

    if (b3 && !getEl(b3, 2)) {
      errors.push("EDI 210 B302 (Invoice Number) is missing.");
    }
    if (b3 && !getEl(b3, 7)) {
      errors.push("EDI 210 B307 (Net Amount Due) is missing.");
    }

    const lineItems = [];
    let currentLine = null;
    for (const seg of txSegments) {
      if (seg.id === "LX") {
        currentLine = {
          lineNumber: parseNumberOrNull(getEl(seg, 1)),
          weight: null,
          weightQualifier: null,
          ladingQuantity: null,
          packaging: null,
          rate: null,
          rateQualifier: null,
          chargeCents: null,
          chargeUsd: null,
          chargeCode: null,
          chargeDescription: null,
          freightClass: null,
        };
        lineItems.push(currentLine);
      } else if (seg.id === "L0") {
        if (!currentLine) {
          currentLine = { lineNumber: parseNumberOrNull(getEl(seg, 1)) || lineItems.length + 1 };
          lineItems.push(currentLine);
        }
        currentLine.weight = parseNumberOrNull(getEl(seg, 4));
        currentLine.weightQualifier = getEl(seg, 5) || null;
        currentLine.ladingQuantity = parseNumberOrNull(getEl(seg, 8));
        currentLine.packaging = getEl(seg, 9) || null;
      } else if (seg.id === "L1") {
        if (!currentLine) {
          currentLine = { lineNumber: parseNumberOrNull(getEl(seg, 1)) || lineItems.length + 1 };
          lineItems.push(currentLine);
        }
        const charge = parseImpliedCents(getEl(seg, 4));
        currentLine.rate = parseNumberOrNull(getEl(seg, 2));
        currentLine.rateQualifier = getEl(seg, 3) || null;
        currentLine.chargeCents = charge.cents;
        currentLine.chargeUsd = charge.usd;
        currentLine.chargeCode = getEl(seg, 8) || null;
        currentLine.chargeDescription = getEl(seg, 12) || null;
      } else if (seg.id === "L7" && currentLine) {
        currentLine.freightClass = getEl(seg, 7) || null;
      }
    }

    if (lineItems.length === 0) {
      warnings.push("EDI 210 contains no L1 charge detail segments.");
    }
    const l3Charge = l3 ? parseImpliedCents(getEl(l3, 5)) : { cents: null, usd: null };
    if (!l3) {
      warnings.push("EDI 210 is missing an L3 total weight and charges summary segment.");
    }

    return {
      invoiceNumber: b3 ? getEl(b3, 2) || null : null,
      shipmentId: b3 ? getEl(b3, 3) || null : null,
      paymentMethod: paymentCode || null,
      paymentMethodDescription: PAYMENT_METHOD_CODES[paymentCode] || null,
      weightUnit: b3 ? getEl(b3, 5) || null : null,
      invoiceDate: b3 ? getEl(b3, 6) || null : null,
      netAmountCents: netAmount.cents,
      netAmountUsd: netAmount.usd,
      correctionIndicator: b3 ? getEl(b3, 8) || null : null,
      deliveryDate: b3 ? getEl(b3, 9) || null : null,
      scac: b3 ? getEl(b3, 11) || null : null,
      lineItems,
      totals: l3
        ? {
            weight: parseNumberOrNull(getEl(l3, 1)),
            weightQualifier: getEl(l3, 2) || null,
            totalChargeCents: l3Charge.cents,
            totalChargeUsd: l3Charge.usd,
            ladingQuantity: parseNumberOrNull(getEl(l3, 11)),
          }
        : null,
    };
  }

  if (txSet === "997") {
    const ak1 = byId("AK1");
    const ak9 = byId("AK9");
    const ackCode = ak9 ? getEl(ak9, 1).toUpperCase() : "";
    const ackMeta = AK9_ACK_CODES[ackCode] || null;

    if (ak9 && !ackCode) {
      errors.push("EDI 997 AK901 (Functional Group Acknowledge Code) is missing.");
    } else if (ackCode && !ackMeta) {
      errors.push(`EDI 997 AK901 value '${ackCode}' is not a valid X12 acknowledgment code (A/E/P/R/M/W/X).`);
    }

    const transactionResponses = [];
    let currentResp = null;
    for (const seg of txSegments) {
      if (seg.id === "AK2") {
        currentResp = {
          transactionSetId: getEl(seg, 1) || null,
          controlNumber: getEl(seg, 2) || null,
          ackCode: null,
          ackDescription: null,
          segmentErrors: [],
        };
        transactionResponses.push(currentResp);
      } else if (seg.id === "AK3" && currentResp) {
        currentResp.segmentErrors.push({
          segmentId: getEl(seg, 1) || null,
          segmentPosition: parseNumberOrNull(getEl(seg, 2)),
          loopId: getEl(seg, 3) || null,
          syntaxErrorCode: getEl(seg, 4) || null,
          elementErrors: [],
        });
      } else if (seg.id === "AK4" && currentResp) {
        const target = currentResp.segmentErrors[currentResp.segmentErrors.length - 1];
        const elErr = {
          elementPosition: getEl(seg, 1) || null,
          dataElementRefNumber: getEl(seg, 2) || null,
          syntaxErrorCode: getEl(seg, 3) || null,
          badDataCopy: getEl(seg, 4) || null,
        };
        if (target) {
          target.elementErrors.push(elErr);
        } else {
          currentResp.segmentErrors.push({ segmentId: null, segmentPosition: null, loopId: null, syntaxErrorCode: null, elementErrors: [elErr] });
        }
      } else if (seg.id === "AK5" && currentResp) {
        const c = getEl(seg, 1).toUpperCase();
        currentResp.ackCode = c || null;
        currentResp.ackDescription = AK5_ACK_CODES[c] || null;
      }
    }

    return {
      functionalGroup: ak1
        ? {
            functionalIdCode: getEl(ak1, 1) || null,
            groupControlNumber: getEl(ak1, 2) || null,
          }
        : null,
      acknowledgment: ak9
        ? {
            ackCode: ackCode || null,
            label: ackMeta ? ackMeta.label : null,
            description: ackMeta ? ackMeta.description : null,
            isLoadAcceptance: false,
            routesToExceptionQueue: ackMeta ? ackMeta.routesToExceptionQueue : true,
            includedCount: parseNumberOrNull(getEl(ak9, 2)),
            receivedCount: parseNumberOrNull(getEl(ak9, 3)),
            acceptedCount: parseNumberOrNull(getEl(ak9, 4)),
          }
        : null,
      transactionResponses,
    };
  }

  if (txSet === "322") {
    const q5 = byId("Q5");
    const n7 = byId("N7");
    const r4List = allById("R4");
    const statusCode = q5 ? getEl(q5, 1).toUpperCase() : "";
    const statusMeta = Q5_STATUS_CODES[statusCode] || null;

    if (q5 && !statusCode) {
      errors.push("EDI 322 Q501 (Status Code) is missing.");
    }
    if (n7 && !getEl(n7, 2)) {
      errors.push("EDI 322 N702 (Equipment Number) is missing.");
    }

    return {
      terminalStatus: q5
        ? {
            statusCode: statusCode || null,
            label: statusMeta ? statusMeta.label : null,
            description: statusMeta ? statusMeta.description : null,
            eventDate: getEl(q5, 2) || null,
            eventTime: getEl(q5, 3) || null,
            timeZone: getEl(q5, 4) || null,
            statusReasonCode: getEl(q5, 5) || null,
            city: getEl(q5, 6) || null,
            state: getEl(q5, 7) || null,
            country: getEl(q5, 8) || null,
          }
        : null,
      equipment: n7
        ? {
            initial: getEl(n7, 1) || null,
            number: getEl(n7, 2) || null,
            containerId: `${getEl(n7, 1)}${getEl(n7, 2)}` || null,
            weight: parseNumberOrNull(getEl(n7, 3)),
            weightQualifier: getEl(n7, 4) || null,
            length: parseNumberOrNull(getEl(n7, 15)),
            equipmentType: getEl(n7, 22) || null,
          }
        : null,
      ports: r4List.map((r4) => ({
        functionCode: getEl(r4, 1) || null,
        locationQualifier: getEl(r4, 2) || null,
        locationId: getEl(r4, 3) || null,
        portName: getEl(r4, 4) || null,
        country: getEl(r4, 5) || null,
        terminalName: getEl(r4, 6) || null,
        state: getEl(r4, 8) || null,
      })),
    };
  }

  return null;
}

/**
 * Parses an ANSI ASC X12 freight document (single or multi-transaction interchange,
 * or unwrapped ST...SE snippet) into structured JSON with validation diagnostics.
 *
 * @param {string} raw
 * @param {{ elementSeparator?: string, segmentTerminator?: string, subElementSeparator?: string }} [options]
 */
export function parseFreightX12(raw, options = {}) {
  const { delimiters, segments } = tokenizeX12(raw, options);
  const errors = [];
  const warnings = [];

  if (segments.length === 0) {
    return {
      valid: false,
      delimiters,
      envelope: { isa: null, gs: null, ge: null, iea: null },
      transactions: [],
      transactionCount: 0,
      segmentCount: 0,
      errors: ["Empty or unparseable X12 input: no segments found."],
      warnings: [],
    };
  }

  const isaSeg = segments.find((s) => s.id === "ISA") || null;
  const gsSeg = segments.find((s) => s.id === "GS") || null;
  const geSeg = segments.find((s) => s.id === "GE") || null;
  const ieaSeg = segments.find((s) => s.id === "IEA") || null;

  const envelope = {
    isa: isaSeg
      ? {
          authorizationQualifier: getEl(isaSeg, 1) || null,
          securityQualifier: getEl(isaSeg, 3) || null,
          senderQualifier: getEl(isaSeg, 5) || null,
          senderId: getEl(isaSeg, 6) || null,
          receiverQualifier: getEl(isaSeg, 7) || null,
          receiverId: getEl(isaSeg, 8) || null,
          date: getEl(isaSeg, 9) || null,
          time: getEl(isaSeg, 10) || null,
          controlVersion: getEl(isaSeg, 12) || null,
          controlNumber: getEl(isaSeg, 13) || null,
          ackRequested: getEl(isaSeg, 14) || null,
          usageIndicator: getEl(isaSeg, 15) || null,
        }
      : null,
    gs: gsSeg
      ? {
          functionalIdCode: getEl(gsSeg, 1) || null,
          senderCode: getEl(gsSeg, 2) || null,
          receiverCode: getEl(gsSeg, 3) || null,
          date: getEl(gsSeg, 4) || null,
          time: getEl(gsSeg, 5) || null,
          groupControlNumber: getEl(gsSeg, 6) || null,
          responsibleAgency: getEl(gsSeg, 7) || null,
          version: getEl(gsSeg, 8) || null,
        }
      : null,
    ge: geSeg
      ? {
          transactionSetCount: parseNumberOrNull(getEl(geSeg, 1)),
          groupControlNumber: getEl(geSeg, 2) || null,
        }
      : null,
    iea: ieaSeg
      ? {
          functionalGroupCount: parseNumberOrNull(getEl(ieaSeg, 1)),
          controlNumber: getEl(ieaSeg, 2) || null,
        }
      : null,
  };

  // Validate envelope pairings when envelope segments are present
  if (isaSeg && !ieaSeg) {
    errors.push("ISA interchange header present without a closing IEA trailer.");
  }
  if (isaSeg && ieaSeg && envelope.isa.controlNumber !== envelope.iea.controlNumber) {
    errors.push(
      `Interchange control number mismatch: ISA13='${envelope.isa.controlNumber}' vs IEA02='${envelope.iea.controlNumber}'.`
    );
  }
  if (gsSeg && !geSeg) {
    errors.push("GS functional group header present without a closing GE trailer.");
  }
  if (gsSeg && geSeg && envelope.gs.groupControlNumber !== envelope.ge.groupControlNumber) {
    errors.push(
      `Functional group control number mismatch: GS06='${envelope.gs.groupControlNumber}' vs GE02='${envelope.ge.groupControlNumber}'.`
    );
  }

  // Partition segments into ST...SE transaction sets
  const txGroups = [];
  let activeTx = null;
  for (const seg of segments) {
    if (seg.id === "ST") {
      if (activeTx) {
        errors.push(`Unclosed ST transaction set '${activeTx.txSet}' before segment #${seg.index}.`);
        txGroups.push(activeTx);
      }
      activeTx = {
        txSet: getEl(seg, 1),
        controlNumber: getEl(seg, 2) || null,
        segments: [seg],
        closed: false,
      };
    } else if (seg.id === "SE") {
      if (!activeTx) {
        errors.push(`Unexpected SE trailer at segment #${seg.index} with no preceding ST header.`);
      } else {
        activeTx.segments.push(seg);
        activeTx.closed = true;
        activeTx.seSegment = seg;
        txGroups.push(activeTx);
        activeTx = null;
      }
    } else if (activeTx) {
      activeTx.segments.push(seg);
    }
  }
  if (activeTx) {
    errors.push(`Transaction set ST*${activeTx.txSet} is missing its closing SE trailer.`);
    txGroups.push(activeTx);
  }

  if (txGroups.length === 0) {
    errors.push("No ST transaction set header found in X12 payload.");
  }

  if (geSeg && envelope.ge.transactionSetCount !== null && txGroups.length > 0) {
    // Only compare when single GS group
    const gsCount = segments.filter((s) => s.id === "GS").length;
    if (gsCount === 1 && envelope.ge.transactionSetCount !== txGroups.length) {
      errors.push(
        `GE01 transaction count (${envelope.ge.transactionSetCount}) does not match actual ST transaction sets (${txGroups.length}).`
      );
    }
  }

  const transactions = txGroups.map((grp) => {
    const txErrors = [];
    const txWarnings = [];
    const meta = TRANSACTION_SETS[grp.txSet] || null;

    if (!meta) {
      txWarnings.push(
        `Transaction set '${grp.txSet || "(empty)"}' is outside the 6 core freight sets (204, 990, 214, 210, 997, 322).`
      );
    } else {
      // Check GS01 functional group compatibility if present
      if (envelope.gs && envelope.gs.functionalIdCode && envelope.gs.functionalIdCode !== meta.functionalGroup) {
        txWarnings.push(
          `GS01 functional group '${envelope.gs.functionalIdCode}' differs from standard '${meta.functionalGroup}' for EDI ${grp.txSet}.`
        );
      }
      // Validate required segments for this transaction set
      const presentIds = new Set(grp.segments.map((s) => s.id));
      for (const reqSeg of meta.requiredSegments) {
        if (!presentIds.has(reqSeg)) {
          txErrors.push(`EDI ${grp.txSet} is missing required segment '${reqSeg}'.`);
        }
      }
    }

    const segmentCountActual = grp.segments.length;
    let segmentCountDeclared = null;
    if (grp.seSegment) {
      segmentCountDeclared = parseNumberOrNull(getEl(grp.seSegment, 1));
      const seControl = getEl(grp.seSegment, 2) || null;
      if (segmentCountDeclared !== null && segmentCountDeclared !== segmentCountActual) {
        txErrors.push(
          `SE01 segment count (${segmentCountDeclared}) does not match actual transaction segment count (${segmentCountActual}, inclusive of ST and SE).`
        );
      }
      if (grp.controlNumber && seControl && grp.controlNumber !== seControl) {
        txErrors.push(`Transaction control number mismatch: ST02='${grp.controlNumber}' vs SE02='${seControl}'.`);
      }
    }

    for (const seg of grp.segments) {
      if (!SEGMENT_DICTIONARY[seg.id]) {
        txWarnings.push(`Unrecognized segment ID '${seg.id}' at segment #${seg.index} (preserved in raw segments).`);
      }
    }

    const header = parseTransactionHeader(grp.txSet, grp.segments, txErrors, txWarnings);
    const { stops, parties, references } = extractPartiesAndStops(grp.segments);

    errors.push(...txErrors);
    warnings.push(...txWarnings);

    return {
      transactionSet: grp.txSet || null,
      transactionName: meta ? meta.name : "Unknown / Non-Core Transaction Set",
      direction: meta ? meta.direction : null,
      referenceUrl: meta ? meta.referenceUrl : "https://exspeedite.com/edi-dictionary",
      controlNumber: grp.controlNumber,
      segmentCountDeclared,
      segmentCountActual,
      header,
      stops,
      parties,
      references,
      segments: grp.segments.map((s) => ({
        index: s.index,
        id: s.id,
        name: SEGMENT_DICTIONARY[s.id]?.name || null,
        elements: s.elements,
      })),
      validation: {
        valid: txErrors.length === 0,
        errors: txErrors,
        warnings: txWarnings,
      },
    };
  });

  return {
    valid: errors.length === 0,
    delimiters,
    envelope,
    transactions,
    transactionCount: transactions.length,
    segmentCount: segments.length,
    errors,
    warnings,
  };
}

/**
 * Convenience validator returning a compact pass/fail summary for an ANSI ASC X12 freight document.
 *
 * @param {string} raw
 * @param {{ elementSeparator?: string, segmentTerminator?: string, subElementSeparator?: string }} [options]
 */
export function validateFreightX12(raw, options = {}) {
  const parsed = parseFreightX12(raw, options);
  return {
    valid: parsed.valid,
    transactionSets: parsed.transactions.map((t) => t.transactionSet).filter(Boolean),
    transactionCount: parsed.transactionCount,
    segmentCount: parsed.segmentCount,
    errors: parsed.errors,
    warnings: parsed.warnings,
    summary: parsed.valid
      ? `Valid X12 freight payload (${parsed.transactionCount} transaction set(s): ${parsed.transactions
          .map((t) => t.transactionSet)
          .join(", ")}; ${parsed.segmentCount} total segments).`
      : `Invalid X12 freight payload: ${parsed.errors.length} error(s) detected.`,
  };
}

/**
 * Looks up a freight X12 segment ID or qualifier code across standard dictionaries.
 *
 * @param {"TRANSACTION_SET"|"SEGMENT"|"B2A"|"B1"|"AT7"|"AT7_REASON"|"AK9"|"AK5"|"S5"|"N1"|"L11"|"Q5"|"G62"|"PAYMENT"} category
 * @param {string} code
 */
export function lookupCode(category, code) {
  const key = String(code ?? "").trim().toUpperCase();
  const maps = {
    TRANSACTION_SET: TRANSACTION_SETS,
    SEGMENT: SEGMENT_DICTIONARY,
    B2A: B2A_PURPOSE_CODES,
    B1: B1_ACTION_CODES,
    AT7: AT7_STATUS_CODES,
    AT7_REASON: AT7_REASON_CODES,
    AK9: AK9_ACK_CODES,
    AK5: AK5_ACK_CODES,
    S5: STOP_REASON_CODES,
    N1: PARTY_ENTITY_CODES,
    L11: REFERENCE_QUALIFIERS,
    Q5: Q5_STATUS_CODES,
    G62: G62_DATE_QUALIFIERS,
    PAYMENT: PAYMENT_METHOD_CODES,
  };
  const dict = maps[String(category ?? "").trim().toUpperCase()];
  if (!dict) return null;
  return dict[key] ?? null;
}
