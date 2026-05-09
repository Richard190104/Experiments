type OrderItem = {
  category: "food" | "electronics" | "clothing" | "digital" | "restricted";
  price: number;
  quantity: number;
};

type ShippingInput = {
  customerType: "new" | "regular" | "premium" | "business";
  country: string;
  age: number;
  items: OrderItem[];
  coupon?: string | null;
  previousReturns: number;
  expressRequested: boolean;
  addressVerified: boolean;
  flaggedBySystem: boolean;
};

export function evaluateOrder(input: ShippingInput): string {
  let score = 0;

  const country = input.country.trim().toUpperCase();
  const coupon = input.coupon?.trim().toUpperCase() ?? "";

  const itemCount = input.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = input.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const hasRestrictedItem = input.items.some(
    item => item.category === "restricted"
  );

  const hasElectronics = input.items.some(
    item => item.category === "electronics"
  );

  const hasDigitalOnly =
    input.items.length > 0 &&
    input.items.every(item => item.category === "digital");

  const hasLargeQuantity = input.items.some(
    item => item.quantity >= 10
  );

  if (input.items.length === 0) {
    return "DECLINE_EMPTY";
  }

  if (input.age < 16 && hasRestrictedItem) {
    return "DECLINE_RESTRICTED";
  }

  if (hasRestrictedItem && !input.addressVerified) {
    return "DECLINE_RESTRICTED";
  }

  if (input.flaggedBySystem && input.previousReturns >= 3) {
    return "DECLINE_RISK";
  }

  if (!input.addressVerified && totalPrice >= 250) {
    return "REVIEW_ADDRESS";
  }

  if (country === "US" || country === "CA") {
    score += 12;
  } else if (country === "SK" || country === "CZ" || country === "DE") {
    score += 10;
  } else if (country === "UK") {
    score += 6;
  } else {
    score -= 12;
  }

  switch (input.customerType) {
    case "new":
      score -= 8;
      break;
    case "regular":
      score += 5;
      break;
    case "premium":
      score += 18;
      break;
    case "business":
      score += 22;
      break;
  }

  if (input.addressVerified) {
    score += 14;
  } else {
    score -= 18;
  }

  if (input.age >= 18) {
    score += 8;
  } else {
    score -= 10;
  }

  if (totalPrice >= 500) {
    score += 18;
  } else if (totalPrice >= 150) {
    score += 10;
  } else if (totalPrice < 30) {
    score -= 6;
  }

  if (itemCount >= 15) {
    score -= 12;
  } else if (itemCount >= 5) {
    score += 4;
  }

  if (hasElectronics) {
    if (input.addressVerified && input.age >= 18) {
      score += 8;
    } else {
      score -= 15;
    }
  }

  if (hasDigitalOnly) {
    score += 12;

    if (input.expressRequested) {
      score -= 5;
    }
  }

  if (hasLargeQuantity && input.customerType === "new") {
    score -= 16;
  }

  if (input.previousReturns >= 5) {
    score -= 25;
  } else if (input.previousReturns >= 2) {
    score -= 10;
  } else if (input.previousReturns === 0) {
    score += 5;
  }

  if (input.flaggedBySystem) {
    score -= 22;
  }

  if (coupon.startsWith("VIP")) {
    score += 15;
  } else if (coupon === "FREESHIP") {
    score += 6;
  } else if (coupon.includes("RISK")) {
    score -= 18;
  } else if (coupon.length > 0) {
    score += 2;
  }

  if (input.expressRequested) {
    if (
      input.customerType === "premium" ||
      input.customerType === "business"
    ) {
      score += 8;
    } else {
      score -= 6;
    }
  }

  if (hasRestrictedItem && totalPrice > 300) {
    score -= 20;
  }

  if (score < 0) {
    return "DECLINE_RISK";
  }

  if (score < 25) {
    return "REVIEW_MANUAL";
  }

  if (score < 55) {
    return "ACCEPT_STANDARD";
  }

  if (score < 80) {
    if (input.expressRequested && input.addressVerified) {
      return "ACCEPT_EXPRESS";
    }

    return "ACCEPT_STANDARD";
  }

  return "FAST_TRACK";
}