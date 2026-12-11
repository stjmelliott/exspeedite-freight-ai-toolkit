/**
 * ANSI ASC X12 Freight EDI Reference Dictionaries (204, 990, 214, 210, 997, 322)
 * Zero-dependency ES module — Node 18+ and browser compatible.
 * Published under MIT License by Exspeedite LLC (https://exspeedite.com/edi).
 */

export const TRANSACTION_SETS = Object.freeze({
  "204": {
    code: "204",
    name: "Motor Carrier Load Tender",
    functionalGroup: "SM",
    direction: "Inbound to Carrier",
    requiredSegments: ["ST", "B2", "B2A", "S5", "SE"],
    referenceUrl: "https://exspeedite.com/edi-204-action",
  },
  "990": {
    code: "990",
    name: "Response to a Load Tender",
    functionalGroup: "GF",
    direction: "Outbound from Carrier",
    requiredSegments: ["ST", "B1", "SE"],
    referenceUrl: "https://exspeedite.com/edi-204-action",
  },
  "214": {
    code: "214",
    name: "Transportation Carrier Shipment Status Message",
    functionalGroup: "QM",
    direction: "Outbound from Carrier",
    requiredSegments: ["ST", "B10", "AT7", "SE"],
    referenceUrl: "https://exspeedite.com/edi-214-status",
  },
  "210": {
    code: "210",
    name: "Motor Carrier Freight Details and Invoice",
    functionalGroup: "IM",
    direction: "Outbound from Carrier",
    requiredSegments: ["ST", "B3", "SE"],
    referenceUrl: "https://exspeedite.com/edi-210-send",
  },
  "997": {
    code: "997",
    name: "Functional Acknowledgment",
    functionalGroup: "FA",
    direction: "Bi-Directional",
    requiredSegments: ["ST", "AK1", "AK9", "SE"],
    referenceUrl: "https://exspeedite.com/edi-997-action",
  },
  "322": {
    code: "322",
    name: "Terminal Operations and Intermodal Ramp Activity",
    functionalGroup: "SO",
    direction: "Inbound / Terminal Feed",
    requiredSegments: ["ST", "Q5", "N7", "SE"],
    referenceUrl: "https://exspeedite.com/intermodal",
  },
});

export const SEGMENT_DICTIONARY = Object.freeze({
  ISA: { name: "Interchange Control Header", role: "Opens the X12 interchange envelope and establishes element, sub-element, and segment delimiters." },
  GS: { name: "Functional Group Header", role: "Groups related transaction sets (SM=204, GF=990, QM=214, IM=210, FA=997, SO=322)." },
  ST: { name: "Transaction Set Header", role: "Starts a single ANSI X12 transaction set and assigns its control number." },
  B2: { name: "Beginning Segment for Shipment Information Transaction (204)", role: "Carries SCAC, shipment identification number, payment method, and weight unit." },
  B2A: { name: "Set Purpose (204)", role: "Declares tender action: 00 = Original, 01 = Cancellation, 04 = Change/Update, 05 = Replace." },
  B1: { name: "Beginning Segment for Booking or Pick-up/Delivery (990)", role: "Carries SCAC, shipment ID, response date, and reservation action (A = Accept, D = Decline)." },
  B10: { name: "Beginning Segment for Transportation Carrier Shipment Status Message (214)", role: "Links carrier reference/PRO number, shipper shipment ID, and SCAC." },
  B3: { name: "Beginning Segment for Carrier's Invoice (210)", role: "Carries invoice number, shipment ID, payment method, net amount due (implied 2 decimals), delivery date, and SCAC." },
  L11: { name: "Business Instructions and Reference Number", role: "Carries reference numbers such as Bill of Lading (BM), Purchase Order (PO), PRO (CN), or pickup/delivery appointments." },
  NTE: { name: "Note / Special Instruction", role: "Free-form dispatch, dock, appointment, or handling instructions." },
  G62: { name: "Date / Time", role: "Earliest/latest or scheduled pickup and delivery date/time windows." },
  PLD: { name: "Pallet Information", role: "Pallet quantity, type, and weight summary." },
  S5: { name: "Stop-Off Details", role: "Defines stop sequence number, reason code (LD/UL/CL/CU), weight, volume, and pieces." },
  N1: { name: "Party Identification", role: "Identifies shipper (SH), consignee (CN), bill-to (BT), or carrier party name and location code." },
  N2: { name: "Additional Name Information", role: "Secondary party name or attention line for the preceding N1 party." },
  N3: { name: "Party Location", role: "Street address lines for the preceding N1 party." },
  N4: { name: "Geographic Location", role: "City, state/province, postal code, and country code for the preceding N1 party." },
  G61: { name: "Contact", role: "Facility contact name, telephone, or email for a stop or party." },
  AT7: { name: "Shipment Status Details (214)", role: "Reports shipment status code, reason code, appointment status/reason, date, time, and time zone." },
  AT8: { name: "Shipment Weight, Packaging and Quantity Data (214)", role: "Weight, pieces, and lading quantity associated with a 214 status." },
  MS1: { name: "Equipment, Shipment, or Real Property Location (214)", role: "City, state/province, and country where a status milestone occurred." },
  MS2: { name: "Equipment or Container Owner and Type (214)", role: "Equipment owner SCAC, trailer/container number, and equipment type." },
  L0: { name: "Line Item - Quantity and Weight (210)", role: "Line number, billed weight, volume, and lading quantity for an invoice line." },
  L1: { name: "Rate and Charges (210)", role: "Freight rate, charge amount (implied 2 decimals), and accessorial/linehaul charge code." },
  L3: { name: "Total Weight and Charges (210)", role: "Control totals for billed weight, freight charges, and piece counts." },
  L7: { name: "Tariff Reference (210)", role: "Tariff number, item, or NMFC freight class mapped to an invoice line." },
  LX: { name: "Transaction Set Line Number", role: "Assigns a sequential loop index for stops, status loops, or invoice lines." },
  AK1: { name: "Functional Group Response Header (997)", role: "Identifies the functional group code and group control number being acknowledged." },
  AK2: { name: "Transaction Set Response Header (997)", role: "Identifies a specific transaction set ID and control number inside the acknowledged group." },
  AK3: { name: "Data Segment Note (997)", role: "Pinpoints a segment ID, position, loop ID, and syntax error code inside an acknowledged transaction." },
  AK4: { name: "Data Element Note (997)", role: "Pinpoints the exact failing element position, data element reference number, and syntax error code." },
  AK5: { name: "Transaction Set Response Trailer (997)", role: "Reports transaction-set acknowledgment status (A, E, R, etc.)." },
  AK9: { name: "Functional Group Response Trailer (997)", role: "Reports group acknowledgment status (A/E/R) and included/received/accepted counts. Syntax receipt only — never load acceptance." },
  Q5: { name: "Status Details (322)", role: "Intermodal terminal/rail container movement status (ingate, outgate, rail arrival, released) driving Last Free Day (LFD)." },
  N7: { name: "Equipment Details (322 / 204)", role: "Container/trailer initial, number, weight, seal, chassis, and length." },
  R4: { name: "Port or Terminal (322)", role: "Port, rail ramp, or terminal function code, UN/LOCODE or SPLC, name, and country." },
  SE: { name: "Transaction Set Trailer", role: "Closes a transaction set with total included segment count (including ST and SE) and matching control number." },
  GE: { name: "Functional Group Trailer", role: "Closes the GS functional group with transaction set count and matching group control number." },
  IEA: { name: "Interchange Control Trailer", role: "Closes the ISA interchange envelope with functional group count and matching interchange control number." },
});

export const B2A_PURPOSE_CODES = Object.freeze({
  "00": {
    code: "00",
    label: "Original",
    description: "Original Motor Carrier Load Tender — creates a new pending tender awaiting carrier EDI 990 response.",
    operationalAction: "Create Pending Order; await dispatcher review and outbound EDI 990 Accept (A) or Decline (D).",
  },
  "01": {
    code: "01",
    label: "Cancellation",
    description: "Load Tender Cancellation — requests cancellation of a previously tendered load.",
    operationalAction: "Flag active order for dispatcher review before releasing assigned tractor or carrier commitment.",
  },
  "04": {
    code: "04",
    label: "Change / Update",
    description: "Load Tender Update — modifies stops, appointment windows, weights, or reference numbers on an existing tender.",
    operationalAction: "Flag active order for dispatcher review rather than silently overwriting committed stop appointments.",
  },
  "05": {
    code: "05",
    label: "Replace",
    description: "Replace Tender — supersedes a prior tender payload with a full replacement shipment record.",
    operationalAction: "Compare against active order state and require dispatcher confirmation prior to replacing commitments.",
  },
});

export const B1_ACTION_CODES = Object.freeze({
  A: { code: "A", label: "Accepted", description: "Reservation Accepted — carrier commits capacity to the tendered EDI 204 shipment." },
  D: { code: "D", label: "Declined", description: "Reservation Declined — carrier rejects the tendered EDI 204 shipment." },
  B: { code: "B", label: "Conditional / Counterproposal", description: "Reservation accepted conditionally pending rate, equipment, or appointment confirmation." },
  E: { code: "E", label: "Accepted with Changes", description: "Carrier accepted the shipment with modified pickup or delivery parameters." },
});

export const AT7_STATUS_CODES = Object.freeze({
  X3: { code: "X3", label: "Arrived at Pick-up Location", description: "Tractor/equipment arrived at shipper dock or facility geofence." },
  AF: { code: "AF", label: "Carrier Departed Pick-up Location with Shipment", description: "Freight loaded and carrier departed shipper origin." },
  X6: { code: "X6", label: "En Route to Delivery Location", description: "In-transit position update, check call, or dispatcher exception milestone." },
  X1: { code: "X1", label: "Arrived at Delivery Location", description: "Tractor/equipment arrived at consignee facility or dock." },
  D1: { code: "D1", label: "Completed Unloading at Delivery Location", description: "Freight unloaded and delivered; POD ready for billing." },
  AA: { code: "AA", label: "Pick-up Appointment Date and/or Time", description: "Confirmed pickup appointment date/time window." },
  AB: { code: "AB", label: "Delivery Appointment Date and/or Time", description: "Confirmed consignee delivery appointment date/time window." },
  AG: { code: "AG", label: "Estimated Delivery", description: "Updated estimated time of arrival (ETA) at consignee." },
  A7: { code: "A7", label: "Refused by Consignee", description: "Consignee refused partial or full delivery; OS&D review required." },
  A9: { code: "A9", label: "Shipment Damaged", description: "Cargo damage reported in transit or at dock." },
  CP: { code: "CP", label: "Completed Loading at Pick-up Location", description: "Loading finished at shipper prior to departure." },
  J1: { code: "J1", label: "Delivered to Connecting Line", description: "Interline or drayage handoff to connecting carrier or rail ramp." },
  OA: { code: "OA", label: "Out-Gate", description: "Container or trailer outgated from intermodal ramp or marine terminal." },
  X2: { code: "X2", label: "Estimated Time of Arrival at Pick-up Location", description: "Projected ETA to shipper origin." },
  X4: { code: "X4", label: "Arrived at Terminal Location", description: "Shipment arrived at intermediate cross-dock or terminal." },
  X5: { code: "X5", label: "Arrived at Delivery Location Loading Dock", description: "Trailer spotted at consignee unloading door." },
  X8: { code: "X8", label: "Arrived at Pick-up Location Loading Dock", description: "Trailer spotted at shipper loading door." },
  SD: { code: "SD", label: "Shipment Delayed", description: "Shipment delayed in transit or at facility." },
});

export const AT7_REASON_CODES = Object.freeze({
  NS: "Normal Status",
  A1: "Missed Delivery",
  A3: "Shipment Returned to Shipper",
  A5: "Unable to Locate",
  AA: "Pick-up Appointment",
  AB: "Delivery Appointment",
  AG: "Estimated Delivery",
  AI: "Mechanical Breakdown",
  AM: "Weather Delay",
  AN: "Holiday / Closed",
  AO: "Carrier Delay",
  AP: "Shipper Delay",
  AQ: "Consignee Delay",
  AT: "Traffic Delay",
  AV: "Waiting for Equipment",
  AW: "Customs Hold",
  B6: "Driver Detention / Loading or Unloading Delay",
  BD: "Border Clearance Delay",
  HB: "Held for Paperwork / Billing",
  NC: "No Contact / No Response",
});

export const AK9_ACK_CODES = Object.freeze({
  A: {
    code: "A",
    label: "Accepted",
    description: "All transaction sets in the functional group passed X12 syntax validation. Syntax receipt only — never load acceptance.",
    routesToExceptionQueue: false,
  },
  E: {
    code: "E",
    label: "Accepted, But Errors Were Noted",
    description: "Functional group accepted with syntax warnings or minor element violations; review AK3/AK4 notes.",
    routesToExceptionQueue: true,
  },
  P: {
    code: "P",
    label: "Partially Accepted",
    description: "At least one transaction set in the functional group was rejected while others passed.",
    routesToExceptionQueue: true,
  },
  R: {
    code: "R",
    label: "Rejected",
    description: "Functional group failed X12 syntax validation and must be corrected and retransmitted.",
    routesToExceptionQueue: true,
  },
  M: {
    code: "M",
    label: "Rejected (MAC Failed)",
    description: "Message Authentication Code (MAC) verification failed.",
    routesToExceptionQueue: true,
  },
  W: {
    code: "W",
    label: "Rejected (Assurance Failed Validity Tests)",
    description: "Security or assurance validation failed.",
    routesToExceptionQueue: true,
  },
  X: {
    code: "X",
    label: "Rejected (Content After Decryption Could Not Be Analyzed)",
    description: "Decrypted interchange content could not be parsed.",
    routesToExceptionQueue: true,
  },
});

export const AK5_ACK_CODES = Object.freeze({
  A: "Accepted",
  E: "Accepted, But Errors Were Noted",
  M: "Rejected, Message Authentication Code (MAC) Failed",
  R: "Rejected",
  W: "Rejected, Assurance Failed Validity Tests",
  X: "Rejected, Content After Decryption Could Not Be Analyzed",
});

export const STOP_REASON_CODES = Object.freeze({
  LD: "Load",
  UL: "Unload",
  CL: "Complete Load",
  CU: "Complete Unload",
  PL: "Part Load",
  PU: "Part Unload",
  DT: "Drop Trailer",
  RT: "Retrieve Trailer",
});

export const PARTY_ENTITY_CODES = Object.freeze({
  SH: "Shipper",
  CN: "Consignee",
  BT: "Bill-to Party",
  CA: "Carrier",
  SF: "Ship From",
  ST: "Ship To",
  BY: "Buying Party (Purchaser)",
  PF: "Party to Receive Freight Bill",
  VN: "Vendor",
});

export const REFERENCE_QUALIFIERS = Object.freeze({
  BM: "Bill of Lading Number",
  PO: "Purchase Order Number",
  SI: "Shipper's Identifying Number for Shipment (SID)",
  CN: "Carrier's Reference Number (PRO / Invoice)",
  MB: "Master Bill of Lading",
  PU: "Previous Bill of Lading / Pickup Number",
  DO: "Delivery Order Number",
  EQ: "Equipment Number",
  CR: "Customer Reference Number",
  CO: "Customer Order Number",
  ON: "Dealer Order Number",
  P8: "Pickup Reference Number",
  QN: "Stop Sequence Reference",
  ZZ: "Mutually Defined",
});

export const Q5_STATUS_CODES = Object.freeze({
  I: { code: "I", label: "In-Gate", description: "Container or trailer ingated at marine or rail terminal." },
  OA: { code: "OA", label: "Out-Gate", description: "Container or trailer outgated from terminal; triggers per-diem clock." },
  RL: { code: "RL", label: "Rail Arrival / Released", description: "Container grounded or released at rail ramp; triggers Last Free Day (LFD) window." },
  W: { code: "W", label: "Released / Available for Pickup", description: "Container cleared customs/freight hold and available for drayage pickup." },
  A: { code: "A", label: "Arrival", description: "Vessel or train arrival at terminal." },
  D: { code: "D", label: "Departure", description: "Vessel or train departure from terminal." },
  P: { code: "P", label: "Placed", description: "Container spotted/placed at ramp or yard slot." },
  E: { code: "E", label: "Empty Return", description: "Empty container returned to depot or terminal; stops per-diem clock." },
  U: { code: "U", label: "Unloaded", description: "Container discharged from vessel or railcar." },
});

export const G62_DATE_QUALIFIERS = Object.freeze({
  "10": "Requested Ship / Pickup Date",
  "37": "Ship Not Before",
  "38": "Ship No Later Than",
  "53": "Deliver Not Before",
  "54": "Deliver No Later Than",
  "68": "Current Schedule Ship",
  "69": "Scheduled Delivery Date",
  "70": "Scheduled Pickup Date",
  "86": "Actual Pickup Date",
});

export const PAYMENT_METHOD_CODES = Object.freeze({
  PP: "Prepaid (by Seller/Shipper)",
  CC: "Collect",
  TP: "Third Party Pay",
  MX: "Mixed",
});
