type EventKind = "login" | "purchase" | "refund" | "support" | "security";

type UserEvent = {
  kind: EventKind;
  value: number;
  success: boolean;
};

type TrustRiskInput = {
  accountAgeDays: number;
  plan: "trial" | "basic" | "pro" | "enterprise";
  region: string;
  verified: boolean;
  requestedAmount: number;
  events: UserEvent[];
  coupon?: string | null;
  flags: string[];
};

export function evaluateTrustRisk(input: TrustRiskInput): string {
  let trust = 0;
  let risk = 0;

  if (input.accountAgeDays < 0) {
    risk += 40;
    trust -= 10;
  } else if (input.accountAgeDays < 30) {
    trust += 5;
    risk += 15;
  } else if (input.accountAgeDays <= 365) {
    trust += 15;
    risk += 5;
  } else {
    trust += 25;
    risk -= 5;

    if (input.accountAgeDays > 1500) {
      trust += 10;
      risk -= 5;
    }
  }

  switch (input.plan) {
    case "trial":
      trust -= 5;
      risk += 10;
      break;
    case "basic":
      trust += 5;
      risk += 5;
      break;
    case "pro":
      trust += 15;
      break;
    case "enterprise":
      trust += 25;
      risk -= 10;
      break;
  }

  const region = input.region.trim().toUpperCase();

  if (region === "EU" || region === "EEA") {
    trust += 8;
    risk -= 3;
  } else if (region === "US" || region === "CA") {
    trust += 5;
  } else if (region === "APAC") {
    trust += 3;
    risk += 4;
  } else {
    trust -= 4;
    risk += 12;
  }

  const flags = new Set(input.flags.map(flag => flag.trim().toLowerCase()));

  if (flags.has("banned")) {
    risk += 100;
    trust -= 40;
  }

  if (flags.has("verified")) {
    trust += 12;
    risk -= 8;
  }

  if (flags.has("manual-review")) {
    risk += 20;
  }

  if (flags.has("trusted")) {
    trust += 20;
    risk -= 10;
  }

  if (flags.has("suspicious")) {
    risk += 25;
    trust -= 10;
  }

  if (flags.size >= 4) {
    trust += 5;
    risk += 5;
  }

  for (const event of input.events) {
    if (event.value < 0) {
      risk += 10;
      continue;
    }

    if (event.kind === "login") {
      if (event.success) {
        trust += 2;
        risk += Math.max(0, Math.floor(event.value / 20) - 2);
      } else {
        risk += 12 + Math.floor(event.value / 10);
        trust -= 3;
      }
    }

    if (event.kind === "purchase") {
      if (event.success) {
        trust += Math.min(Math.floor(event.value / 50), 10);

        if (event.value >= 500) {
          trust += 8;
        }

        risk -= 2;
      } else {
        risk += 15;
        trust -= 5;
      }
    }

    if (event.kind === "refund") {
      risk += 5 + Math.floor(event.value / 100);
      trust -= Math.min(Math.floor(event.value / 80), 8);
    }

    if (event.kind === "support") {
      if (event.success) {
        trust += 3;
      } else {
        risk += 4;
      }
    }

    if (event.kind === "security") {
      if (event.value >= 70) {
        risk += 20;
      } else {
        risk += 8;
      }

      if (event.success) {
        trust += 4;
      } else {
        trust -= 6;
      }
    }

    if (risk > 80 && !flags.has("trusted")) {
      trust -= 5;
    }

    if (trust > 60 && risk < 30) {
      risk -= 2;
    }
  }

  const totalSuccessfulPurchases = input.events
    .filter(event => event.kind === "purchase" && event.success && event.value > 0)
    .reduce((sum, event) => sum + event.value, 0);

  const failedEvents = input.events.filter(event => !event.success).length;

  if (totalSuccessfulPurchases >= 1000) {
    trust += 15;
    risk -= 5;
  } else if (totalSuccessfulPurchases >= 300) {
    trust += 8;
  }

  if (failedEvents >= 3) {
    risk += 10;
    trust -= 5;
  }

  if (input.events.length === 0) {
    risk += 8;
    trust -= 6;
  }

  const coupon = input.coupon?.trim() ?? "";
  const upperCoupon = coupon.toUpperCase();
  const digitSum = [...coupon]
    .filter(char => /\d/.test(char))
    .reduce((sum, char) => sum + Number(char), 0);

  if (!coupon) {
    risk += 3;
  } else if (upperCoupon.startsWith("VIP")) {
    trust += 12 + Math.min(digitSum, 8);
    risk -= 3;
  } else if (upperCoupon.includes("RISK")) {
    risk += 18;
    trust -= 4;
  } else if (upperCoupon.endsWith("SAFE")) {
    trust += 10;
  } else {
    trust += (coupon.length % 5) - 2;
  }

  if (digitSum > 15) {
    risk -= 4;
    trust += 4;
  } else if (digitSum === 0 && coupon) {
    risk += 2;
  }

  if (input.requestedAmount <= 0) {
    risk += 20;
    trust -= 10;
  } else if (input.requestedAmount > 1000) {
    risk += 15;
  } else if (input.requestedAmount > 300) {
    risk += 5;
  }

  if (totalSuccessfulPurchases >= input.requestedAmount) {
    trust += 10;
  } else {
    risk += 8;
  }

  if (
    input.verified &&
    (input.plan === "pro" || input.plan === "enterprise")
  ) {
    risk -= 5;
    trust += 5;
  }

  if (risk < 0) {
    risk = 0;
  }

  if (trust < 0) {
    trust = 0;
  }

  if (risk > 100) {
    risk = 100;
  }

  if (trust > 120) {
    trust = 120;
  }

  return `TRUST:${trust};RISK:${risk}`;
}
