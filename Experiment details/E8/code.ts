type ActionKind = "view" | "order" | "cancel" | "review" | "alert";

type UserAction = {
  kind: ActionKind;
  amount: number;
  ok: boolean;
};

type LoyaltyInput = {
  membershipDays: number;
  tier: "bronze" | "silver" | "gold" | "platinum";
  region: string;
  verified: boolean;
  requestValue: number;
  actions: UserAction[];
  promoCode?: string | null;
  tags: string[];
};

export function evaluateLoyaltyCase(input: LoyaltyInput): string {
  let score = 0;
  let penalty = 0;

  if (input.membershipDays < 0) {
    penalty += 25;
    score -= 5;
  } else if (input.membershipDays < 14) {
    score += 3;
    penalty += 12;
  } else if (input.membershipDays <= 180) {
    score += 12;
    penalty += 4;
  } else {
    score += 22;
    penalty -= 3;

    if (input.membershipDays > 1000) {
      score += 8;
      penalty -= 2;
    }
  }

  switch (input.tier) {
    case "bronze":
      score += 2;
      penalty += 4;
      break;
    case "silver":
      score += 8;
      penalty += 2;
      break;
    case "gold":
      score += 16;
      penalty -= 2;
      break;
    case "platinum":
      score += 25;
      penalty -= 6;
      break;
  }

  const region = input.region.trim().toUpperCase();

  if (region === "EU" || region === "EEA") {
    score += 7;
    penalty -= 3;
  } else if (region === "US" || region === "CA") {
    score += 5;
  } else if (region === "APAC") {
    score += 2;
    penalty += 5;
  } else {
    score -= 6;
    penalty += 10;
  }

  const tags = new Set(input.tags.map(tag => tag.trim().toLowerCase()));

  if (tags.has("blacklist")) {
    penalty += 80;
    score -= 30;
  }

  if (tags.has("loyal")) {
    score += 18;
    penalty -= 6;
  }

  if (tags.has("manual")) {
    penalty += 18;
  }

  if (tags.has("staff")) {
    score += 20;
    penalty -= 10;
  }

  if (tags.has("abuse")) {
    score -= 12;
    penalty += 28;
  }

  if (tags.size >= 4) {
    score += 4;
    penalty += 4;
  }

  for (const action of input.actions) {
    if (action.amount < 0) {
      penalty += 12;
      continue;
    }

    if (action.kind === "view") {
      if (action.ok) {
        score += 1;
      } else {
        penalty += 3;
      }
    }

    if (action.kind === "order") {
      if (action.ok) {
        score += Math.min(Math.floor(action.amount / 40), 12);
        penalty -= 1;

        if (action.amount >= 400) {
          score += 6;
        }
      } else {
        score -= 4;
        penalty += 14;
      }
    }

    if (action.kind === "cancel") {
      penalty += 6 + Math.floor(action.amount / 100);
      score -= Math.min(Math.floor(action.amount / 60), 6);
    }

    if (action.kind === "review") {
      if (action.ok) {
        score += 5;

        if (action.amount >= 4) {
          score += 3;
        }
      } else {
        penalty += 9;
        score -= 2;
      }
    }

    if (action.kind === "alert") {
      if (action.amount >= 70) {
        penalty += 22;
      } else {
        penalty += 9;
      }

      if (action.ok) {
        score += 2;
      } else {
        score -= 7;
      }
    }

    if (penalty > 60 && !tags.has("loyal")) {
      score -= 4;
    }

    if (score > 70 && penalty < 25) {
      penalty -= 2;
    }
  }

  const totalSuccessfulOrders = input.actions
    .filter(action => action.kind === "order" && action.ok && action.amount > 0)
    .reduce((sum, action) => sum + action.amount, 0);

  const failedActions = input.actions.filter(action => !action.ok).length;
  const cancelActions = input.actions.filter(action => action.kind === "cancel").length;

  if (totalSuccessfulOrders >= 1200) {
    score += 14;
    penalty -= 4;
  } else if (totalSuccessfulOrders >= 500) {
    score += 7;
  }

  if (failedActions >= 3) {
    penalty += 12;
    score -= 6;
  }

  if (cancelActions >= 2) {
    penalty += 10;
  }

  const promo = input.promoCode?.trim() ?? "";
  const upperPromo = promo.toUpperCase();
  const digitSum = [...promo]
    .filter(char => /\d/.test(char))
    .reduce((sum, char) => sum + Number(char), 0);

  if (!promo) {
    penalty += 2;
  } else if (upperPromo.startsWith("BOOST")) {
    score += 10 + Math.min(digitSum, 6);
  } else if (upperPromo.endsWith("WARN")) {
    penalty += 16;
    score -= 3;
  } else if (upperPromo.includes("SAFE")) {
    score += 8;
    penalty -= 3;
  } else {
    score += (promo.length % 4) - 1;
  }

  if (digitSum >= 10) {
    score += 3;
    penalty -= 2;
  } else if (digitSum === 0 && promo) {
    penalty += 3;
  }

  if (input.requestValue <= 0) {
    penalty += 18;
    score -= 8;
  } else if (input.requestValue > 1500) {
    penalty += 14;
  } else if (input.requestValue > 600) {
    penalty += 6;
  }

  if (totalSuccessfulOrders >= input.requestValue) {
    score += 9;
  } else {
    penalty += 7;
  }

  if (
    input.verified &&
    (input.tier === "gold" || input.tier === "platinum")
  ) {
    score += 6;
    penalty -= 4;
  }

  if (penalty < 0) {
    penalty = 0;
  }

  if (score < 0) {
    score = 0;
  }

  if (penalty > 120) {
    penalty = 120;
  }

  if (score > 130) {
    score = 130;
  }

  return `SCORE:${score};PENALTY:${penalty}`;
}