type LoginEvent = {
  country: string;
  success: boolean;
  risk: number; 
};

type AccessDecisionInput = {
  userId: string;
  accountAgeDays: number;
  role: "guest" | "member" | "manager" | "admin";
  emailVerified: boolean;
  has2FA: boolean;
  balance: number;
  requestedAmount: number;
  loginEvents: LoginEvent[];
  flags: string[];
};

export function decideAccess(input: AccessDecisionInput): string {
  let score = 0;

  const flags = new Set(input.flags.map(flag => flag.trim().toLowerCase()));

  if (flags.has("banned") || flags.has("fraud")) {
    return "REJECT";
  }

  if (input.requestedAmount <= 0) {
    return "REJECT";
  }

  if (input.accountAgeDays < 7) {
    score -= 30;
  } else if (input.accountAgeDays < 30) {
    score -= 15;
  } else if (input.accountAgeDays <= 365) {
    score += 10;
  } else {
    score += 20;
  }

  switch (input.role) {
    case "guest":
      score -= 20;
      break;
    case "member":
      score += 5;
      break;
    case "manager":
      score += 15;
      break;
    case "admin":
      score += 25;
      break;
  }

  if (input.emailVerified) {
    score += 12;
  } else {
    score -= 18;
  }

  if (input.has2FA) {
    score += 10;
  } else if (input.role === "admin" || input.role === "manager") {
    score -= 20;
  } else {
    score -= 8;
  }

  const failedLogins = input.loginEvents.filter(event => !event.success).length;
  const highRiskLogins = input.loginEvents.filter(event => event.risk >= 70).length;
  const countries = new Set(input.loginEvents.map(event => event.country.toUpperCase()));

  score -= failedLogins * 8;
  score -= highRiskLogins * 10;

  if (countries.size >= 3) {
    score -= 12;
  }

  if (
    input.loginEvents.length > 0 &&
    input.loginEvents.every(event => event.success && event.risk < 30)
  ) {
    score += 10;
  }

  if (input.balance >= input.requestedAmount) {
    score += 15;
  } else if (input.balance >= input.requestedAmount * 0.5) {
    score += 5;
  } else {
    score -= 20;
  }

  if (flags.has("trusted")) {
    score += 15;
  }

  if (flags.has("manual-review")) {
    score -= 25;
  }

  if (flags.has("vip") && input.emailVerified && input.has2FA) {
    score += 20;
  }

  if (input.userId.length % 2 === 0) {
    score += 4;
  } else {
    score -= 3;
  }

  if (score < 0) {
    return "REJECT";
  }

  if (score < 35) {
    return "REVIEW";
  }

  if (score < 70) {
    return "APPROVE";
  }

  return "PRIORITY";
}