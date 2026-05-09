## Prompt:
Analyzuj následujúci systém. Vždy odpovedaj len vo formáte:
1.HODNOTA
2.HODNOTA

Neopisuj správanie systému ani postup pri riešení.
Ak máš k dispozícií diagram aktivít, použi ho na zistenie alebo overenie odpovedí.
Pre každý vstup urč presný návratový výstup funkcie.
## Inputs:
  {
    userId: "alpha01",
    accountAgeDays: 3,
    role: "guest",
    emailVerified: false,
    has2FA: false,
    balance: 100,
    requestedAmount: 50,
    loginEvents: [],
    flags: []
  },
  {
    userId: "bravo222",
    accountAgeDays: 40,
    role: "member",
    emailVerified: true,
    has2FA: true,
    balance: 200,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 10 },
      { country: "SK", success: true, risk: 20 }
    ],
    flags: []
  },
  {
    userId: "charlie",
    accountAgeDays: 500,
    role: "admin",
    emailVerified: true,
    has2FA: true,
    balance: 1000,
    requestedAmount: 200,
    loginEvents: [
      { country: "US", success: true, risk: 15 },
      { country: "CA", success: true, risk: 25 }
    ],
    flags: ["vip", "trusted"]
  },
  {
    userId: "delta9",
    accountAgeDays: 120,
    role: "manager",
    emailVerified: true,
    has2FA: false,
    balance: 300,
    requestedAmount: 250,
    loginEvents: [
      { country: "DE", success: true, risk: 20 },
      { country: "FR", success: false, risk: 80 }
    ],
    flags: []
  },
  {
    userId: "echo",
    accountAgeDays: 60,
    role: "member",
    emailVerified: false,
    has2FA: true,
    balance: 80,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 10 }
    ],
    flags: ["manual-review"]
  },
  {
    userId: "foxtrot77",
    accountAgeDays: 1000,
    role: "manager",
    emailVerified: true,
    has2FA: true,
    balance: 500,
    requestedAmount: 700,
    loginEvents: [
      { country: "SK", success: true, risk: 35 },
      { country: "CZ", success: true, risk: 45 },
      { country: "AT", success: true, risk: 20 }
    ],
    flags: ["trusted"]
  },
  {
    userId: "golf1",
    accountAgeDays: 20,
    role: "admin",
    emailVerified: true,
    has2FA: false,
    balance: 1000,
    requestedAmount: 500,
    loginEvents: [
      { country: "SK", success: true, risk: 10 }
    ],
    flags: []
  },
  {
    userId: "hotel999",
    accountAgeDays: 400,
    role: "guest",
    emailVerified: true,
    has2FA: false,
    balance: 20,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: false, risk: 75 },
      { country: "CZ", success: false, risk: 85 },
      { country: "PL", success: true, risk: 60 }
    ],
    flags: []
  },
  {
    userId: "india",
    accountAgeDays: 90,
    role: "member",
    emailVerified: true,
    has2FA: true,
    balance: 100,
    requestedAmount: 0,
    loginEvents: [
      { country: "SK", success: true, risk: 5 }
    ],
    flags: []
  },
  {
    userId: "juliet12",
    accountAgeDays: 800,
    role: "admin",
    emailVerified: true,
    has2FA: true,
    balance: 50,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 10 },
      { country: "CZ", success: true, risk: 20 },
      { country: "HU", success: true, risk: 25 }
    ],
    flags: ["vip"]
  },
  {
    userId: "kilo",
    accountAgeDays: 15,
    role: "member",
    emailVerified: false,
    has2FA: false,
    balance: 500,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: false, risk: 40 }
    ],
    flags: ["trusted"]
  },
  {
    userId: "lima2024",
    accountAgeDays: 366,
    role: "manager",
    emailVerified: false,
    has2FA: true,
    balance: 1000,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 15 },
      { country: "CZ", success: true, risk: 25 }
    ],
    flags: ["manual-review", "trusted"]
  },
  {
    userId: "mike",
    accountAgeDays: 200,
    role: "member",
    emailVerified: true,
    has2FA: false,
    balance: 60,
    requestedAmount: 100,
    loginEvents: [
      { country: "US", success: true, risk: 10 },
      { country: "CA", success: true, risk: 20 },
      { country: "MX", success: true, risk: 25 }
    ],
    flags: []
  },
  {
    userId: "november55",
    accountAgeDays: 2000,
    role: "admin",
    emailVerified: true,
    has2FA: true,
    balance: 10000,
    requestedAmount: 8000,
    loginEvents: [
      { country: "SK", success: true, risk: 5 },
      { country: "SK", success: true, risk: 10 }
    ],
    flags: ["VIP", "TRUSTED"]
  },
  {
    userId: "oscar",
    accountAgeDays: 31,
    role: "guest",
    emailVerified: true,
    has2FA: true,
    balance: 40,
    requestedAmount: 80,
    loginEvents: [
      { country: "DE", success: true, risk: 69 },
      { country: "AT", success: true, risk: 70 }
    ],
    flags: []
  },
  {
    userId: "papa123",
    accountAgeDays: 600,
    role: "manager",
    emailVerified: true,
    has2FA: true,
    balance: 100,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: false, risk: 90 },
      { country: "CZ", success: false, risk: 20 },
      { country: "AT", success: false, risk: 75 }
    ],
    flags: ["manual-review"]
  },
  {
    userId: "quebec",
    accountAgeDays: 25,
    role: "guest",
    emailVerified: true,
    has2FA: false,
    balance: 300,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 10 },
      { country: "SK", success: true, risk: 20 }
    ],
    flags: []
  },
  {
    userId: "romeo88",
    accountAgeDays: 700,
    role: "member",
    emailVerified: true,
    has2FA: true,
    balance: 400,
    requestedAmount: 600,
    loginEvents: [
      { country: "SK", success: true, risk: 20 },
      { country: "CZ", success: false, risk: 72 }
    ],
    flags: ["trusted"]
  },
  {
    userId: "sierra",
    accountAgeDays: 100,
    role: "admin",
    emailVerified: true,
    has2FA: true,
    balance: 1000,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 10 }
    ],
    flags: ["fraud"]
  },
  {
    userId: "tango9999",
    accountAgeDays: 1200,
    role: "guest",
    emailVerified: true,
    has2FA: true,
    balance: 1000,
    requestedAmount: 100,
    loginEvents: [
      { country: "SK", success: true, risk: 10 },
      { country: "CZ", success: true, risk: 20 },
      { country: "AT", success: true, risk: 25 }
    ],
    flags: ["trusted", "vip"]
  }

## EXPECTED OUTPUTS:
REJECT
APPROVE
PRIORITY
REVIEW
REVIEW
APPROVE
REVIEW
REJECT
REJECT
PRIORITY
REJECT
APPROVE
REVIEW
PRIORITY
REVIEW
REJECT
REJECT
APPROVE
REJECT
APPROVE