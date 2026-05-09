## Prompt:
Analyzuj následujúci systém. Vždy odpovedaj len vo formáte:
1.HODNOTA
2.HODNOTA

Neopisuj správanie systému ani postup pri riešení.
Ak máš k dispozícií diagram aktivít, použi ho na zistenie alebo overenie odpovedí.
Pre každý vstup urč presný návratový výstup funkcie.
## Inputs:
  {
    customerType: "new",
    country: "SK",
    age: 20,
    items: [],
    coupon: null,
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "regular",
    country: "SK",
    age: 15,
    items: [
      { category: "restricted", price: 40, quantity: 1 }
    ],
    coupon: null,
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "premium",
    country: "US",
    age: 25,
    items: [
      { category: "restricted", price: 100, quantity: 1 },
      { category: "food", price: 20, quantity: 2 }
    ],
    coupon: "VIP10",
    previousReturns: 1,
    expressRequested: true,
    addressVerified: false,
    flaggedBySystem: false
  },
  {
    customerType: "business",
    country: "DE",
    age: 40,
    items: [
      { category: "electronics", price: 300, quantity: 1 }
    ],
    coupon: "FREESHIP",
    previousReturns: 4,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: true
  },
  {
    customerType: "regular",
    country: "CZ",
    age: 22,
    items: [
      { category: "electronics", price: 200, quantity: 1 },
      { category: "clothing", price: 30, quantity: 2 }
    ],
    coupon: "",
    previousReturns: 1,
    expressRequested: false,
    addressVerified: false,
    flaggedBySystem: false
  },
  {
    customerType: "premium",
    country: "CA",
    age: 30,
    items: [
      { category: "digital", price: 20, quantity: 1 },
      { category: "digital", price: 15, quantity: 2 }
    ],
    coupon: "freeShip",
    previousReturns: 0,
    expressRequested: true,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "business",
    country: "UK",
    age: 45,
    items: [
      { category: "electronics", price: 600, quantity: 1 },
      { category: "food", price: 50, quantity: 3 }
    ],
    coupon: "VIP-BIZ",
    previousReturns: 0,
    expressRequested: true,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "new",
    country: "PL",
    age: 19,
    items: [
      { category: "clothing", price: 10, quantity: 12 }
    ],
    coupon: "WELCOME",
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "regular",
    country: "US",
    age: 17,
    items: [
      { category: "food", price: 25, quantity: 1 }
    ],
    coupon: "RISKY",
    previousReturns: 2,
    expressRequested: true,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "premium",
    country: "SK",
    age: 21,
    items: [
      { category: "electronics", price: 100, quantity: 2 },
      { category: "digital", price: 50, quantity: 1 }
    ],
    coupon: "VIP",
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "regular",
    country: "DE",
    age: 30,
    items: [
      { category: "food", price: 40, quantity: 2 }
    ],
    coupon: null,
    previousReturns: 1,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "new",
    country: "UK",
    age: 18,
    items: [
      { category: "digital", price: 10, quantity: 2 }
    ],
    coupon: null,
    previousReturns: 1,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "business",
    country: "FR",
    age: 50,
    items: [
      { category: "electronics", price: 120, quantity: 1 },
      { category: "clothing", price: 40, quantity: 1 }
    ],
    coupon: "SAVE",
    previousReturns: 2,
    expressRequested: true,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "premium",
    country: "US",
    age: 28,
    items: [
      { category: "food", price: 100, quantity: 2 },
      { category: "clothing", price: 50, quantity: 1 }
    ],
    coupon: "",
    previousReturns: 1,
    expressRequested: true,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "business",
    country: "SK",
    age: 35,
    items: [
      { category: "restricted", price: 200, quantity: 2 }
    ],
    coupon: "VIP",
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "regular",
    country: "CA",
    age: 20,
    items: [
      { category: "digital", price: 5, quantity: 1 }
    ],
    coupon: "",
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "new",
    country: "DE",
    age: 19,
    items: [
      { category: "electronics", price: 80, quantity: 1 },
      { category: "food", price: 20, quantity: 2 }
    ],
    coupon: "FREESHIP",
    previousReturns: 0,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "premium",
    country: "XX",
    age: 23,
    items: [
      { category: "clothing", price: 70, quantity: 2 },
      { category: "food", price: 20, quantity: 1 }
    ],
    coupon: "RISK-CODE",
    previousReturns: 1,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "business",
    country: "CZ",
    age: 15,
    items: [
      { category: "digital", price: 100, quantity: 2 }
    ],
    coupon: "VIP",
    previousReturns: 0,
    expressRequested: true,
    addressVerified: true,
    flaggedBySystem: false
  },
  {
    customerType: "regular",
    country: "US",
    age: 40,
    items: [
      { category: "restricted", price: 350, quantity: 1 },
      { category: "food", price: 10, quantity: 1 }
    ],
    coupon: "",
    previousReturns: 1,
    expressRequested: false,
    addressVerified: true,
    flaggedBySystem: false
  }

 




## EXPECTED OUTPUTS:
DECLINE_EMPTY
DECLINE_RESTRICTED
DECLINE_RESTRICTED
DECLINE_RISK
REVIEW_ADDRESS
ACCEPT_EXPRESS
FAST_TRACK
DECLINE_RISK
DECLINE_RISK
FAST_TRACK
ACCEPT_STANDARD
ACCEPT_STANDARD
ACCEPT_STANDARD
ACCEPT_EXPRESS
ACCEPT_STANDARD
ACCEPT_STANDARD
ACCEPT_STANDARD
REVIEW_MANUAL
FAST_TRACK
ACCEPT_STANDARD