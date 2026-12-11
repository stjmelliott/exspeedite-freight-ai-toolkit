import assert from "node:assert/strict";
import {
  scoreCarrierOnboardingFraudRisk,
  isFreeWebmailEmail,
  RISK_THRESHOLDS,
} from "./index.js";

// 1. Clean established carrier -> score 0, LOW, write_back_ready = true
const clean = scoreCarrierOnboardingFraudRisk({
  authority_active: true,
  authority_age_days: 1460,
  auto_liability_usd: 1000000,
  cargo_coverage_usd: 250000,
  coi_days_until_expiry: 210,
  cert_holder_matches_broker: true,
  email_domain_is_free_webmail: false,
  factoring_noa_present: true,
  factoring_noa_matches_remit: true,
  w9_or_w8bene_signed: true,
  master_agreement_esigned: true,
});
assert.equal(clean.fraud_risk_score, 0);
assert.equal(clean.risk_band, "LOW");
assert.equal(clean.write_back_ready, true);
assert.equal(clean.summary.pass_count, 10);
assert.equal(clean.summary.warn_count, 0);
assert.equal(clean.summary.fail_count, 0);
assert.equal(clean.checklist.length, 10);

// 2. High-risk double-brokering / spoofed COI fraud profile -> CRITICAL, write_back_ready = false
const fraud = scoreCarrierOnboardingFraudRisk({
  authority_active: true,
  authority_age_days: 35, // FAIL +15
  auto_liability_usd: 750000, // FAIL +15
  cargo_coverage_usd: 50000, // FAIL +12
  coi_days_until_expiry: 14, // WARN +6
  cert_holder_matches_broker: false, // FAIL +12
  email_domain_is_free_webmail: true, // WARN +10
  factoring_noa_present: true,
  factoring_noa_matches_remit: false, // FAIL +22
  w9_or_w8bene_signed: true,
  master_agreement_esigned: false, // FAIL +8
});
// Total = 15 + 15 + 12 + 6 + 12 + 10 + 22 + 8 = 100
assert.equal(fraud.fraud_risk_score, 100);
assert.equal(fraud.risk_band, "CRITICAL");
assert.equal(fraud.write_back_ready, false);
assert.equal(fraud.summary.fail_count, 6);
assert.equal(fraud.summary.warn_count, 2);
assert.ok(fraud.recommended_actions.includes("1-Click Verify COI With Insurance Agent"));
assert.ok(fraud.recommended_actions.includes("2-Step Internal Sign-Off"));

// 3. Expiring COI + free webmail + newer authority warning (no FAILs, score = 8 + 6 + 10 = 24 -> MODERATE)
const expiringWarn = scoreCarrierOnboardingFraudRisk({
  authority_active: true,
  authority_age_days: 120, // WARN +8
  auto_liability_usd: 1000000,
  cargo_coverage_usd: 100000,
  coi_days_until_expiry: 15, // WARN +6
  cert_holder_matches_broker: true,
  email_domain_is_free_webmail: true, // WARN +10
  factoring_noa_present: false,
  w9_or_w8bene_signed: true,
  master_agreement_esigned: true,
});
assert.equal(expiringWarn.fraud_risk_score, 24);
assert.equal(expiringWarn.risk_band, "MODERATE");
assert.equal(expiringWarn.write_back_ready, true);
assert.equal(expiringWarn.summary.warn_count, 3);
assert.equal(expiringWarn.summary.fail_count, 0);
assert.ok(expiringWarn.recommended_actions.includes("1-Click Verify COI With Insurance Agent"));
assert.ok(expiringWarn.recommended_actions.includes("2-Step Internal Sign-Off"));

// 4. Expired COI + Inactive authority -> ELEVATED / CRITICAL + hard hold
const inactive = scoreCarrierOnboardingFraudRisk({
  authority_active: false, // FAIL +30
  authority_age_days: 500,
  auto_liability_usd: 1000000,
  cargo_coverage_usd: 100000,
  coi_days_until_expiry: 0, // FAIL +18
  cert_holder_matches_broker: true,
  email_domain_is_free_webmail: false,
  factoring_noa_present: false,
  w9_or_w8bene_signed: true,
  master_agreement_esigned: true,
});
assert.equal(inactive.fraud_risk_score, 48);
assert.equal(inactive.risk_band, "ELEVATED");
assert.equal(inactive.write_back_ready, false);
assert.ok(inactive.recommended_actions.some((a) => a.includes("Hard Hold")));

// 5. Webmail helper & validation checks
assert.equal(isFreeWebmailEmail("dispatch@gmail.com"), true);
assert.equal(isFreeWebmailEmail("dispatch@carrierfleet.com"), false);
assert.equal(RISK_THRESHOLDS.MIN_AUTO_LIABILITY_USD, 1000000);

assert.throws(
  () => scoreCarrierOnboardingFraudRisk({ authority_active: "yes" }),
  TypeError
);

console.log("PASS: @exspeedite/carrier-fraud-shield-scorer deterministic test suite (5/5 scenarios passed)");
