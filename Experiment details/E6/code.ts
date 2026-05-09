type AccountStatus = "ACTIVE" | "SUSPENDED" | "BANNED";
type TicketType = "BASIC" | "FLEX" | "PREMIUM";
type RequestedAction = "REFUND" | "CHANGE" | "UPGRADE";
type RiskLevel = "LOW" | "MEDIUM" | "HIGH";
type LoyaltyTier = "NONE" | "SILVER" | "GOLD";

type RequestInput = {
  accountStatus: AccountStatus;
  ticketType: TicketType;
  requestedAction: RequestedAction;
  daysBeforeDeparture: number;
  hasInsurance: boolean;
  delayMinutes: number;
  medicalProof: boolean;
  previousChanges: number;
  fareDifference: number;
  destinationRiskLevel: RiskLevel;
  paymentChargeback: boolean;
  loyaltyTier: LoyaltyTier;
  customerAge: number;
};

function evaluateTicketRequest(input: RequestInput): string {
  if (input.daysBeforeDeparture < -1) {
    return "INVALID_DATE";
  }

  if (input.accountStatus === "BANNED") {
    return "BLOCKED";
  }

  if (input.paymentChargeback) {
    return "PAYMENT_REVIEW";
  }

  if (input.accountStatus === "SUSPENDED") {
    if (input.requestedAction !== "REFUND") {
      return "ACCOUNT_REVIEW";
    }
  }

  if (input.ticketType === "BASIC") {
    if (input.requestedAction === "REFUND") {
      if (input.delayMinutes >= 180) {
        return "REFUND_FULL";
      }

      if (input.hasInsurance) {
        if (input.medicalProof) {
          return "REFUND_INSURANCE";
        }

        if (input.destinationRiskLevel === "HIGH") {
          return "REFUND_CREDIT";
        }
      }

      if (input.daysBeforeDeparture >= 30) {
        return "REFUND_PARTIAL";
      }

      return "REFUND_DENIED";
    }

    if (input.requestedAction === "CHANGE") {
      if (input.daysBeforeDeparture < 2) {
        return "CHANGE_DENIED";
      }

      if (input.previousChanges >= 1) {
        if (input.loyaltyTier === "GOLD" && input.fareDifference <= 50) {
          return "CHANGE_FEE";
        }

        return "CHANGE_LIMIT";
      }

      if (input.fareDifference > 200) {
        return "CHANGE_REVIEW";
      }

      return "CHANGE_ALLOWED";
    }

    if (input.requestedAction === "UPGRADE") {
      if (input.fareDifference <= 0) {
        return "UPGRADE_INVALID";
      }

      if (input.loyaltyTier === "GOLD" && input.fareDifference <= 150) {
        return "UPGRADE_FREE_FEE";
      }

      return "UPGRADE_PAY";
    }
  }

  if (input.ticketType === "FLEX") {
    if (input.requestedAction === "REFUND") {
      if (input.daysBeforeDeparture < 1 && input.delayMinutes < 120) {
        return "REFUND_LATE_DENIED";
      }

      if (input.destinationRiskLevel === "HIGH" || input.delayMinutes >= 120) {
        return "REFUND_FULL";
      }

      if (input.hasInsurance && input.medicalProof) {
        return "REFUND_FULL";
      }

      return "REFUND_PARTIAL";
    }

    if (input.requestedAction === "CHANGE") {
      if (input.previousChanges >= 3) {
        if (input.loyaltyTier === "GOLD") {
          return "CHANGE_REVIEW";
        }

        return "CHANGE_LIMIT";
      }

      if (input.daysBeforeDeparture < 1) {
        return "CHANGE_FEE";
      }

      if (input.fareDifference > 300) {
        return "CHANGE_REVIEW";
      }

      return "CHANGE_ALLOWED";
    }

    if (input.requestedAction === "UPGRADE") {
      if (input.fareDifference <= 0) {
        return "UPGRADE_INVALID";
      }

      if (input.loyaltyTier === "GOLD" || input.customerAge < 26) {
        return "UPGRADE_DISCOUNT";
      }

      return "UPGRADE_PAY";
    }
  }

  if (input.ticketType === "PREMIUM") {
    if (input.requestedAction === "REFUND") {
      if (input.delayMinutes >= 60) {
        return "REFUND_FULL";
      }

      if (input.medicalProof || input.destinationRiskLevel !== "LOW") {
        return "REFUND_FULL";
      }

      if (input.daysBeforeDeparture >= 1) {
        return "REFUND_FULL";
      }

      return "REFUND_CREDIT";
    }

    if (input.requestedAction === "CHANGE") {
      if (input.previousChanges >= 5) {
        return "CHANGE_REVIEW";
      }

      if (input.fareDifference > 500) {
        return "CHANGE_REVIEW";
      }

      return "CHANGE_ALLOWED";
    }

    if (input.requestedAction === "UPGRADE") {
      if (input.fareDifference <= 0) {
        return "UPGRADE_INVALID";
      }

      return "UPGRADE_INCLUDED";
    }
  }

  return "UNKNOWN";
}