/**
 * @exspeedite/carrier-fraud-shield-scorer v1.0.0
 * Deterministic 0-100 Carrier Onboarding Fraud Shield & 10-Point Compliance Engine
 * Zero external dependencies. Matches EXSPEEDITE live MCP tool `score_carrier_onboarding_fraud_risk`.
 * Homepage: https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding
 * License: MIT
 */

export const RISK_THRESHOLDS = Object.freeze({
  MIN_AUTO_LIABILITY_USD: 1_000_000,
  MIN_CARGO_COVERAGE_USD: 100_000,
  MATURE_AUTHORITY_DAYS: 180,
  MIN_AUTHORITY_FLOOR_DAYS: 90,
  COI_RENEWAL_WARN_DAYS: 30,
  BAND_MODERATE_MIN: 15,
  BAND_ELEVATED_MIN: 35,
  BAND_CRITICAL_MIN: 65,
});

export const FREE_WEBMAIL_DOMAINS = Object.freeze([
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "aol.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
  "mail.com",
  "yandex.com",
  "gmx.com",
  "live.com",
]);

function asFiniteNumber(val, name) {
  const num = Number(val);
  if (val === null || val === "" || !Number.isFinite(num)) {
    throw new TypeError(`${name} must be a finite number.`);
  }
  return num;
}

/**
 * Helper to detect whether an email address belongs to a free consumer webmail provider.
 * @param {string} email
 * @returns {boolean}
 */
export function isFreeWebmailEmail(email) {
  if (typeof email !== "string" || !email.includes("@")) return false;
  const domain = email.trim().toLowerCase().split("@").pop();
  return FREE_WEBMAIL_DOMAINS.includes(domain);
}

/**
 * Evaluate a carrier onboarding packet against EXSPEEDITE's 10-point compliance rules
 * and deterministic 0-100 Fraud Shield risk model.
 *
 * @param {object} args
 * @param {boolean} args.authority_active - FMCSA MC/DOT operating authority is active.
 * @param {number}  args.authority_age_days - Days since operating authority was granted.
 * @param {number}  args.auto_liability_usd - Auto liability coverage limit in USD.
 * @param {number}  args.cargo_coverage_usd - Motor truck cargo coverage limit in USD.
 * @param {number}  args.coi_days_until_expiry - Days remaining until COI expiration (<= 0 = expired).
 * @param {boolean} args.cert_holder_matches_broker - COI Certificate Holder block matches broker legal entity.
 * @param {boolean} args.email_domain_is_free_webmail - True if carrier submitted from consumer webmail.
 * @param {boolean} args.factoring_noa_present - True if a Factoring Notice of Assignment (NOA) is on file.
 * @param {boolean} [args.factoring_noa_matches_remit] - True if factoring NOA matches submitted remittance details.
 * @param {boolean} args.w9_or_w8bene_signed - Official IRS W-9 / W-8BEN-E (or CRA/WSIB) signed and uploaded.
 * @param {boolean} args.master_agreement_esigned - Master Broker-Carrier Agreement e-signed.
 * @returns {object} Deterministic fraud score, risk band, 10-point checklist, recommended_actions, and write_back_ready.
 */
export function scoreCarrierOnboardingFraudRisk(args = {}) {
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
      throw new TypeError(`${key} must be a boolean.`);
    }
  }

  const authorityAgeDays = asFiniteNumber(args.authority_age_days, "authority_age_days");
  const autoLiabilityUsd = asFiniteNumber(args.auto_liability_usd, "auto_liability_usd");
  const cargoCoverageUsd = asFiniteNumber(args.cargo_coverage_usd, "cargo_coverage_usd");
  const coiDaysUntilExpiry = asFiniteNumber(args.coi_days_until_expiry, "coi_days_until_expiry");
  if (authorityAgeDays < 0 || autoLiabilityUsd < 0 || cargoCoverageUsd < 0) {
    throw new RangeError("authority_age_days, auto_liability_usd, and cargo_coverage_usd must be non-negative.");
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
  if (authorityAgeDays >= RISK_THRESHOLDS.MATURE_AUTHORITY_DAYS) {
    addCheck(
      2,
      "authority_age_maturity",
      "FMCSA Authority Age & Tenure",
      "PASS",
      0,
      `Authority active for ${authorityAgeDays} days (>= 180-day maturity threshold).`
    );
  } else if (authorityAgeDays >= RISK_THRESHOLDS.MIN_AUTHORITY_FLOOR_DAYS) {
    addCheck(
      2,
      "authority_age_maturity",
      "FMCSA Authority Age & Tenure",
      "WARN",
      8,
      `Newer authority (${authorityAgeDays} days; between 90 and 179 days) — apply heightened fraud review.`
    );
  } else {
    addCheck(
      2,
      "authority_age_maturity",
      "FMCSA Authority Age & Tenure",
      "FAIL",
      15,
      `Newly granted authority (${authorityAgeDays} days < 90-day floor) — elevated double-brokering / chameleon carrier risk.`
    );
  }

  // 3. Auto Liability ($1,000,000 minimum)
  addCheck(
    3,
    "auto_liability_minimum",
    "Auto Liability Coverage (>= $1,000,000)",
    autoLiabilityUsd >= RISK_THRESHOLDS.MIN_AUTO_LIABILITY_USD ? "PASS" : "FAIL",
    autoLiabilityUsd >= RISK_THRESHOLDS.MIN_AUTO_LIABILITY_USD ? 0 : 15,
    autoLiabilityUsd >= RISK_THRESHOLDS.MIN_AUTO_LIABILITY_USD
      ? `Auto liability limit $${autoLiabilityUsd.toLocaleString("en-US")} meets or exceeds $1,000,000 minimum.`
      : `Auto liability limit $${autoLiabilityUsd.toLocaleString("en-US")} is below $1,000,000 minimum requirement.`
  );

  // 4. Cargo Coverage ($100,000 minimum)
  addCheck(
    4,
    "cargo_coverage_minimum",
    "Motor Truck Cargo Coverage (>= $100,000)",
    cargoCoverageUsd >= RISK_THRESHOLDS.MIN_CARGO_COVERAGE_USD ? "PASS" : "FAIL",
    cargoCoverageUsd >= RISK_THRESHOLDS.MIN_CARGO_COVERAGE_USD ? 0 : 12,
    cargoCoverageUsd >= RISK_THRESHOLDS.MIN_CARGO_COVERAGE_USD
      ? `Cargo coverage limit $${cargoCoverageUsd.toLocaleString("en-US")} meets or exceeds $100,000 minimum.`
      : `Cargo coverage limit $${cargoCoverageUsd.toLocaleString("en-US")} is below $100,000 minimum requirement.`
  );

  // 5. COI Expiration Window
  if (coiDaysUntilExpiry > RISK_THRESHOLDS.COI_RENEWAL_WARN_DAYS) {
    addCheck(
      5,
      "coi_expiration_window",
      "COI Expiration Window",
      "PASS",
      0,
      `COI valid for ${coiDaysUntilExpiry} days (> 30-day renewal buffer).`
    );
  } else if (coiDaysUntilExpiry >= 1) {
    addCheck(
      5,
      "coi_expiration_window",
      "COI Expiration Window",
      "WARN",
      6,
      `COI expires in ${coiDaysUntilExpiry} days (within 30-day renewal warning window).`
    );
  } else {
    addCheck(
      5,
      "coi_expiration_window",
      "COI Expiration Window",
      "FAIL",
      18,
      `COI is EXPIRED (${coiDaysUntilExpiry} days remaining) — load dispatch blocked until renewed COI is verified.`
    );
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
    addCheck(
      8,
      "factoring_noa_alignment",
      "Factoring NOA & Remittance Alignment",
      "PASS",
      0,
      "No Factoring NOA present; direct carrier remittance verified."
    );
  } else if (factoringNoaMatchesRemit) {
    addCheck(
      8,
      "factoring_noa_alignment",
      "Factoring NOA & Remittance Alignment",
      "PASS",
      0,
      "Factoring Notice of Assignment (NOA) matches submitted remittance account."
    );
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

  // 9. Signed IRS W-9 / W-8BEN-E (or CRA/WSIB)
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
  if (fraudRiskScore >= RISK_THRESHOLDS.BAND_CRITICAL_MIN) {
    riskBand = "CRITICAL";
  } else if (fraudRiskScore >= RISK_THRESHOLDS.BAND_ELEVATED_MIN) {
    riskBand = "ELEVATED";
  } else if (fraudRiskScore >= RISK_THRESHOLDS.BAND_MODERATE_MIN) {
    riskBand = "MODERATE";
  } else {
    riskBand = "LOW";
  }

  const passCount = checklist.filter((c) => c.verdict === "PASS").length;
  const warnCount = checklist.filter((c) => c.verdict === "WARN").length;
  const failCount = checklist.filter((c) => c.verdict === "FAIL").length;
  const writeBackReady = failCount === 0 && fraudRiskScore < RISK_THRESHOLDS.BAND_ELEVATED_MIN;

  const recommendedActions = [];
  if (
    !args.cert_holder_matches_broker ||
    coiDaysUntilExpiry <= RISK_THRESHOLDS.COI_RENEWAL_WARN_DAYS ||
    autoLiabilityUsd < RISK_THRESHOLDS.MIN_AUTO_LIABILITY_USD ||
    cargoCoverageUsd < RISK_THRESHOLDS.MIN_CARGO_COVERAGE_USD ||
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
    fraud_risk_score: fraudRiskScore,
    risk_band: riskBand,
    write_back_ready: writeBackReady,
    summary: {
      total_checks: 10,
      pass_count: passCount,
      warn_count: warnCount,
      fail_count: failCount,
    },
    checklist,
    recommended_actions: recommendedActions,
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
    reference_url: "https://exspeedite.com/carrier-fraud-shield-zero-login-onboarding",
  };
}

export default scoreCarrierOnboardingFraudRisk;
