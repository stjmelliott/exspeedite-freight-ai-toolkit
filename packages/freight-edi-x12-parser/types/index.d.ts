export interface DelimiterOptions {
  elementSeparator?: string;
  segmentTerminator?: string;
  subElementSeparator?: string;
}

export interface DetectedDelimiters {
  elementSeparator: string;
  segmentTerminator: string;
  subElementSeparator: string;
  repetitionSeparator: string;
  detectedFrom: "ISA" | "ISA-fixed" | "ISA-relaxed" | "snippet" | "default";
}

export interface RawSegment {
  index: number;
  id: string;
  elements: string[];
  raw: string;
}

export interface AnnotatedSegment {
  index: number;
  id: string;
  name: string | null;
  elements: string[];
}

export interface X12Envelope {
  isa: {
    authorizationQualifier: string | null;
    securityQualifier: string | null;
    senderQualifier: string | null;
    senderId: string | null;
    receiverQualifier: string | null;
    receiverId: string | null;
    date: string | null;
    time: string | null;
    controlVersion: string | null;
    controlNumber: string | null;
    ackRequested: string | null;
    usageIndicator: string | null;
  } | null;
  gs: {
    functionalIdCode: string | null;
    senderCode: string | null;
    receiverCode: string | null;
    date: string | null;
    time: string | null;
    groupControlNumber: string | null;
    responsibleAgency: string | null;
    version: string | null;
  } | null;
  ge: {
    transactionSetCount: number | null;
    groupControlNumber: string | null;
  } | null;
  iea: {
    functionalGroupCount: number | null;
    controlNumber: string | null;
  } | null;
}

export interface PartyInfo {
  entityCode: string | null;
  entityDescription: string | null;
  name: string | null;
  idQualifier: string | null;
  idCode: string | null;
  addressLines: string[];
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
}

export interface ReferenceNumber {
  value: string | null;
  qualifier: string | null;
  qualifierDescription: string | null;
  description: string | null;
  stopSequence: number | null;
}

export interface StopDate {
  dateQualifier: string | null;
  dateQualifierDescription: string | null;
  date: string | null;
  timeQualifier: string | null;
  time: string | null;
  timeZone: string | null;
}

export interface FreightStop {
  stopSequence: number | null;
  reasonCode: string | null;
  reasonDescription: string | null;
  weight: number | null;
  weightUnit: string | null;
  pieces: number | null;
  packaging: string | null;
  volume: number | null;
  volumeUnit: string | null;
  dates: StopDate[];
  party: PartyInfo | null;
  references: ReferenceNumber[];
  notes: string[];
}

export interface ParsedTransaction {
  transactionSet: string | null;
  transactionName: string;
  direction: string | null;
  referenceUrl: string;
  controlNumber: string | null;
  segmentCountDeclared: number | null;
  segmentCountActual: number;
  header: Record<string, unknown> | null;
  stops: FreightStop[];
  parties: PartyInfo[];
  references: ReferenceNumber[];
  segments: AnnotatedSegment[];
  validation: {
    valid: boolean;
    errors: string[];
    warnings: string[];
  };
}

export interface ParsedFreightX12 {
  valid: boolean;
  delimiters: DetectedDelimiters;
  envelope: X12Envelope;
  transactions: ParsedTransaction[];
  transactionCount: number;
  segmentCount: number;
  errors: string[];
  warnings: string[];
}

export interface ValidationResult {
  valid: boolean;
  transactionSets: string[];
  transactionCount: number;
  segmentCount: number;
  errors: string[];
  warnings: string[];
  summary: string;
}

export type CodeCategory =
  | "TRANSACTION_SET"
  | "SEGMENT"
  | "B2A"
  | "B1"
  | "AT7"
  | "AT7_REASON"
  | "AK9"
  | "AK5"
  | "S5"
  | "N1"
  | "L11"
  | "Q5"
  | "G62"
  | "PAYMENT";

export function detectDelimiters(raw: string, overrides?: DelimiterOptions): DetectedDelimiters;
export function tokenizeX12(raw: string, options?: DelimiterOptions): { delimiters: DetectedDelimiters; segments: RawSegment[] };
export function parseFreightX12(raw: string, options?: DelimiterOptions): ParsedFreightX12;
export function validateFreightX12(raw: string, options?: DelimiterOptions): ValidationResult;
export function lookupCode(category: CodeCategory, code: string): unknown;

export declare const TRANSACTION_SETS: Readonly<Record<string, {
  code: string;
  name: string;
  functionalGroup: string;
  direction: string;
  requiredSegments: string[];
  referenceUrl: string;
}>>;
export declare const SEGMENT_DICTIONARY: Readonly<Record<string, { name: string; role: string }>>;
export declare const B2A_PURPOSE_CODES: Readonly<Record<string, { code: string; label: string; description: string; operationalAction: string }>>;
export declare const B1_ACTION_CODES: Readonly<Record<string, { code: string; label: string; description: string }>>;
export declare const AT7_STATUS_CODES: Readonly<Record<string, { code: string; label: string; description: string }>>;
export declare const AT7_REASON_CODES: Readonly<Record<string, string>>;
export declare const AK9_ACK_CODES: Readonly<Record<string, { code: string; label: string; description: string; routesToExceptionQueue: boolean }>>;
export declare const AK5_ACK_CODES: Readonly<Record<string, string>>;
export declare const STOP_REASON_CODES: Readonly<Record<string, string>>;
export declare const PARTY_ENTITY_CODES: Readonly<Record<string, string>>;
export declare const REFERENCE_QUALIFIERS: Readonly<Record<string, string>>;
export declare const Q5_STATUS_CODES: Readonly<Record<string, { code: string; label: string; description: string }>>;
export declare const G62_DATE_QUALIFIERS: Readonly<Record<string, string>>;
export declare const PAYMENT_METHOD_CODES: Readonly<Record<string, string>>;
