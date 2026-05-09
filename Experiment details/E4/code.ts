type EventStatus = "success" | "failed" | "refunded";

type PaymentEvent = {
  amount: number;
  status: EventStatus;
};

type RiskInput = {
  userId: string;
  region: string;
  accountAgeDays: number;
  tier: "trial" | "starter" | "growth" | "scale" | "vip";
  events: PaymentEvent[];
  deviceIds: string[];
  tags: string[];
  code?: string | null;
};

export function evaluateRiskAccess(input: RiskInput): string {
  let score = 0;
  const notes: string[] = [];

  // 1. Region logic
  const region = input.region.trim().toUpperCase();

  if (region === "EU" || region === "EEA") {
    score += 12;
    notes.push("R");
  } else if (region === "US" || region === "CA") {
    score += 8;
  } else if (region === "APAC") {
    score += 5;
  } else {
    score -= 6;
    notes.push("X");
  }

  // 2. Account age logic
  const ageDays = Math.max(0, input.accountAgeDays);

  if (ageDays < 7) {
    score -= 25;
  } else if (ageDays < 30) {
    score -= 10;
  } else if (ageDays <= 365) {
    score += Math.min(Math.floor(ageDays / 30), 10);
  } else {
    score += 18;

    if (ageDays > 1500) {
      score += 7;
    }
  }

  // 3. Tier logic
  switch (input.tier) {
    case "trial":
      score -= 5;
      break;
    case "starter":
      score += 4;
      break;
    case "growth":
      score += 14;
      break;
    case "scale":
      score += 24;
      break;
    case "vip":
      score += 35;
      break;
  }

  // 4. Event logic
  const totalAmount = input.events.reduce((sum, event) => sum + event.amount, 0);
  const failed = input.events.filter(event => event.status === "failed").length;
  const refunded = input.events.filter(event => event.status === "refunded").length;
  const successful = input.events.filter(event => event.status === "success");

  score += Math.min(Math.floor(totalAmount / 50), 35);
  score += successful.length * 3;
  score -= failed * 9;
  score -= refunded * 5;

  if (input.events.some(event => event.amount >= 500 && event.status === "success")) {
    score += 18;
    notes.push("B");
  }

  if (input.events.length >= 6) {
    score += 6;
  }

  if (input.events.length > 0 && input.events.every(event => event.amount < 20)) {
    score -= 12;
  }

  if (failed >= 2 && refunded >= 1) {
    score -= 14;
    notes.push("F");
  }

  // 5. Device logic
  const uniqueDevices = new Set(input.deviceIds);

  score += Math.min(uniqueDevices.size * 4, 16);

  if (input.deviceIds.length !== uniqueDevices.size) {
    score -= 7;
  }

  if (uniqueDevices.size === 0) {
    score -= 11;
  }

  // 6. Tags logic
  const tags = new Set(input.tags.map(tag => tag.toLowerCase().trim()));

  if (tags.has("verified")) {
    score += 16;
  }

  if (tags.has("manual-review")) {
    score -= 18;
  }

  if (tags.has("chargeback")) {
    score -= 35;
  }

  if (tags.has("trusted") && tags.has("verified")) {
    score += 10;
  }

  if (tags.has("staff")) {
    score += 25;
    notes.push("S");
  }

  if (tags.has("bot")) {
    score -= 30;
  }

  if (tags.size >= 5) {
    score += 7;
  }

  // 7. Code logic
  const code = input.code?.trim() ?? "";
  const upperCode = code.toUpperCase();
  const digitSum = [...code]
    .filter(char => /\d/.test(char))
    .reduce((sum, char) => sum + Number(char), 0);

  if (!code) {
    score -= 3;
  } else if (upperCode.startsWith("SAFE")) {
    score += 12 + (digitSum % 7);
  } else if (upperCode.endsWith("X")) {
    score -= 10;
  } else if (upperCode.includes("PLUS")) {
    score += 9;
  } else {
    score += (code.length % 6) - 2;
  }

  if (digitSum > 20) {
    score += 8;
  } else if (digitSum === 0 && code) {
    score -= 4;
  }

  // 8. Score interaction logic
  if (score >= 80 && !tags.has("manual-review")) {
    score += 11;
  } else if (score < 20 && (input.tier === "vip" || input.tier === "scale")) {
    score += 13;
  } else if (score < 0 && tags.has("verified")) {
    score += 9;
  }

  // 9. Region/tier compliance penalty
  if (
    region !== "EU" &&
    region !== "EEA" &&
    region !== "US" &&
    region !== "CA" &&
    input.tier === "vip" &&
    !tags.has("staff")
  ) {
    score -= 22;
  }

  // 10. User ID hash logic
  const charScore = [...input.userId]
    .reduce((sum, char) => sum + char.charCodeAt(0), 0) % 17;

  score += charScore;

  if (input.userId.length % 2 === 0) {
    score += 5;
  } else {
    score -= 3;
  }

  // 11. Final penalties and bonuses
  if (tags.has("chargeback") && failed >= 1) {
    score -= 20;
  }

  if (totalAmount === 0 && ageDays < 30) {
    score -= 8;
  }

  if (notes.includes("B") && tags.has("trusted")) {
    score += 6;
  }

  // 12. Classification
  let label: string;

  if (score < 0) {
    label = "BLOCK";
  } else if (score < 35) {
    label = "WEAK";
  } else if (score < 75) {
    label = "OK";
  } else if (score < 120) {
    label = "STRONG";
  } else {
    label = "ELITE";
  }

  const suffix = notes.length > 0 ? notes.join("") : "N";

  return `${label}:${score}:${suffix}`;
}