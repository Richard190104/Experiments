type PolicyStatus = "ACTIVE" | "LAPSED" | "CANCELLED" | "UNDER_REVIEW";
type PaymentStatus = "PAID" | "OVERDUE";
type ClaimType = "HEALTH" | "TRAVEL" | "DEVICE";
type RiskLevel = "LOW" | "MEDIUM" | "HIGH";
type Tier = "BASIC" | "PLUS" | "ELITE";
type Channel = "APP" | "AGENT";
type DamageType = "THEFT" | "ACCIDENTAL" | "WARRANTY" | "NONE";

type ClaimInput = {
  policyStatus: PolicyStatus;
  paymentStatus: PaymentStatus;
  accountFlagged: boolean;
  riskLevel: RiskLevel;
  tier: Tier;
  claimType: ClaimType;
  claimAmount: number;
  claimDaysAfterEvent: number;
  customerAge: number;
  documentsComplete: boolean;
  channel: Channel;

  emergency: boolean;
  preExistingCondition: boolean;

  delayHours: number;
  missedConnection: boolean;
  lostBaggage: boolean;
  destinationRiskLevel: RiskLevel;
  boughtBeforeWarning: boolean;

  deviceAgeMonths: number;
  damageType: DamageType;
  policeReport: boolean;
};

function evaluateClaim(input: ClaimInput): string {
  if (input.claimDaysAfterEvent < 0) {
    return "INVALID_EVENT_DATE";
  }

  if (input.customerAge < 0) {
    return "INVALID_AGE";
  }

  if (input.accountFlagged && input.riskLevel === "HIGH") {
    return "FRAUD_LOCK";
  }

  if (input.policyStatus === "CANCELLED") {
    return "POLICY_CANCELLED";
  }

  if (input.paymentStatus === "OVERDUE") {
    if (input.tier === "ELITE" && input.claimAmount <= 200) {
      return "PAYMENT_EXCEPTION";
    }

    return "PAYMENT_REQUIRED";
  }

  if (input.policyStatus === "UNDER_REVIEW") {
    if (input.claimType === "TRAVEL" && input.delayHours >= 12) {
      return "MANUAL_REVIEW";
    }

    return "POLICY_REVIEW";
  }

  if (input.policyStatus === "LAPSED") {
    if (
      input.claimType === "HEALTH" &&
      input.emergency &&
      input.claimDaysAfterEvent <= 2
    ) {
      return "GRACE_HEALTH_REVIEW";
    }

    return "POLICY_LAPSED";
  }

  if (input.claimAmount <= 0) {
    return "INVALID_AMOUNT";
  }

  if (input.claimAmount > 10000) {
    if (
      input.tier === "ELITE" &&
      input.documentsComplete &&
      !input.accountFlagged
    ) {
      return "SENIOR_REVIEW";
    }

    return "AMOUNT_REVIEW";
  }

  if (!input.documentsComplete) {
    if (input.channel === "AGENT" && input.claimAmount <= 300) {
      return "DOCS_ASSIST";
    }

    return "DOCS_REQUIRED";
  }

  if (input.claimType === "HEALTH") {
    if (input.preExistingCondition) {
      if (input.emergency && input.tier !== "BASIC") {
        return "MEDICAL_REVIEW";
      }

      return "PRE_EXISTING_DENIED";
    }

    if (input.emergency) {
      if (input.claimAmount <= 1000) {
        return "APPROVE_FAST";
      }

      return "MEDICAL_REVIEW";
    }

    if (input.claimDaysAfterEvent > 30) {
      return "LATE_HEALTH_DENIED";
    }

    if (input.tier === "BASIC") {
      if (input.claimAmount <= 500) {
        return "APPROVE_PARTIAL";
      }

      return "HEALTH_DEDUCTIBLE";
    }

    if (input.tier === "PLUS") {
      if (input.claimAmount <= 2000) {
        return "APPROVE_FULL";
      }

      return "MEDICAL_REVIEW";
    }

    if (input.tier === "ELITE") {
      if (input.riskLevel === "HIGH") {
        return "MEDICAL_REVIEW";
      }

      return "APPROVE_FULL";
    }
  }

  if (input.claimType === "TRAVEL") {
    if (input.delayHours >= 24) {
      if (input.tier === "BASIC" && input.claimAmount > 800) {
        return "TRAVEL_CAP_REVIEW";
      }

      return "APPROVE_FULL";
    }

    if (input.delayHours >= 6) {
      if (input.missedConnection) {
        return "APPROVE_FULL";
      }

      if (input.tier === "BASIC") {
        return "APPROVE_PARTIAL";
      }

      return "APPROVE_FULL";
    }

    if (input.lostBaggage) {
      if (input.claimDaysAfterEvent > 7) {
        return "LATE_BAGGAGE_DENIED";
      }

      if (input.claimAmount > 1500) {
        return "BAGGAGE_REVIEW";
      }

      return "APPROVE_FULL";
    }

    if (input.destinationRiskLevel === "HIGH") {
      if (input.boughtBeforeWarning) {
        return "MANUAL_REVIEW";
      }

      return "RISK_EXCLUSION";
    }

    return "TRAVEL_DENIED";
  }

  if (input.claimType === "DEVICE") {
    if (input.deviceAgeMonths > 36) {
      if (input.tier === "ELITE" && input.claimAmount <= 400) {
        return "APPROVE_PARTIAL";
      }

      return "DEVICE_TOO_OLD";
    }

    if (input.damageType === "THEFT") {
      if (input.policeReport) {
        if (input.claimAmount > 2500) {
          return "THEFT_REVIEW";
        }

        return "APPROVE_FULL";
      }

      return "POLICE_REPORT_REQUIRED";
    }

    if (input.damageType === "ACCIDENTAL") {
      if (input.tier === "BASIC" && input.claimAmount > 300) {
        return "APPROVE_PARTIAL";
      }

      if (input.riskLevel === "HIGH") {
        return "DEVICE_REVIEW";
      }

      return "APPROVE_FULL";
    }

    if (input.damageType === "WARRANTY") {
      if (input.deviceAgeMonths <= 12) {
        return "WARRANTY_REDIRECT";
      }

      return "DEVICE_DENIED";
    }
  }

  return "UNKNOWN";
}