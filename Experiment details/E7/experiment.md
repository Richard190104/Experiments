## Prompt
Analyzuj nasledujúci diagram aktivít. 
Odpovedz na každú otázku iba jednou návratovou hodnotou funkcie, bez vysvetlenia, bez odrážok a bez dodatočného textu.
Formát odpovede:
HODNOTA
HODNOTA
HODNOTA

Aký string vráti funkcia evaluateTicketRequest pre nasledujúce vstupy?
 
## Inputs
  {
    accountAgeDays: 10,
    plan: "trial",
    region: "EU",
    verified: false,
    requestedAmount: 100,
    events: [
      { kind: "login", value: 30, success: true },
      { kind: "purchase", value: 80, success: true }
    ],
    coupon: null,
    flags: []
  },
  {
    accountAgeDays: 200,
    plan: "basic",
    region: "US",
    verified: true,
    requestedAmount: 120,
    events: [
      { kind: "login", value: 5, success: true },
      { kind: "purchase", value: 150, success: true },
      { kind: "support", value: 0, success: true }
    ],
    coupon: "SAVE",
    flags: ["verified"]
  },
  {
    accountAgeDays: 800,
    plan: "pro",
    region: "APAC",
    verified: true,
    requestedAmount: 500,
    events: [
      { kind: "purchase", value: 600, success: true },
      { kind: "login", value: 75, success: false },
      { kind: "security", value: 80, success: false }
    ],
    coupon: "VIP7",
    flags: ["trusted", "verified"]
  },
  {
    accountAgeDays: 1600,
    plan: "enterprise",
    region: "EEA",
    verified: true,
    requestedAmount: 1000,
    events: [
      { kind: "purchase", value: 700, success: true },
      { kind: "purchase", value: 400, success: true },
      { kind: "refund", value: 120, success: true },
      { kind: "login", value: 10, success: true }
    ],
    coupon: "VIP999",
    flags: ["trusted", "verified", "beta", "internal"]
  },
  {
    accountAgeDays: -2,
    plan: "basic",
    region: "XX",
    verified: false,
    requestedAmount: 50,
    events: [
      { kind: "login", value: 10, success: false },
      { kind: "purchase", value: -20, success: true },
      { kind: "support", value: 0, success: false }
    ],
    coupon: "RISKY",
    flags: ["suspicious"]
  },
  {
    accountAgeDays: 45,
    plan: "trial",
    region: "CA",
    verified: false,
    requestedAmount: 0,
    events: [],
    coupon: "",
    flags: ["manual-review"]
  },
  {
    accountAgeDays: 400,
    plan: "enterprise",
    region: "EU",
    verified: true,
    requestedAmount: 300,
    events: [
      { kind: "security", value: 60, success: true },
      { kind: "purchase", value: 300, success: true },
      { kind: "support", value: 0, success: false },
      { kind: "login", value: 25, success: true }
    ],
    coupon: "AB12SAFE",
    flags: ["verified"]
  },
  {
    accountAgeDays: 100,
    plan: "pro",
    region: "LATAM",
    verified: true,
    requestedAmount: 2000,
    events: [
      { kind: "purchase", value: 1200, success: true },
      { kind: "refund", value: 500, success: true },
      { kind: "security", value: 90, success: false },
      { kind: "login", value: 100, success: false }
    ],
    coupon: "HELLO",
    flags: ["manual-review", "verified", "suspicious", "x"]
  },
  {
    accountAgeDays: 25,
    plan: "basic",
    region: "SK",
    verified: false,
    requestedAmount: 250,
    events: [
      { kind: "purchase", value: 250, success: false },
      { kind: "login", value: 40, success: false },
      { kind: "login", value: 20, success: false },
      { kind: "support", value: 0, success: false }
    ],
    coupon: "VIP1",
    flags: []
  },
  {
    accountAgeDays: 365,
    plan: "pro",
    region: "US",
    verified: true,
    requestedAmount: 300,
    events: [
      { kind: "purchase", value: 150, success: true },
      { kind: "purchase", value: 200, success: true },
      { kind: "login", value: 10, success: true },
      { kind: "security", value: 20, success: true }
    ],
    coupon: "CODE888",
    flags: ["trusted", "verified"]
  },
  {
    accountAgeDays: 1501,
    plan: "enterprise",
    region: "APAC",
    verified: false,
    requestedAmount: 1100,
    events: [
      { kind: "purchase", value: 500, success: true },
      { kind: "purchase", value: 500, success: true },
      { kind: "purchase", value: 200, success: false },
      { kind: "refund", value: 900, success: true }
    ],
    coupon: "VIP",
    flags: ["trusted", "manual-review"]
  },
  {
    accountAgeDays: 5,
    plan: "trial",
    region: "OTHER",
    verified: false,
    requestedAmount: 50,
    events: [
      { kind: "security", value: 100, success: false },
      { kind: "login", value: 80, success: false },
      { kind: "purchase", value: 20, success: false }
    ],
    coupon: "RISK-99",
    flags: ["banned"]
  },
  {
    accountAgeDays: 90,
    plan: "basic",
    region: "EU",
    verified: true,
    requestedAmount: 75,
    events: [
      { kind: "login", value: 0, success: true },
      { kind: "support", value: 0, success: true },
      { kind: "purchase", value: 75, success: true }
    ],
    coupon: "NOSAFE",
    flags: ["verified", "manual-review"]
  },
  {
    accountAgeDays: 700,
    plan: "pro",
    region: "CA",
    verified: true,
    requestedAmount: 700,
    events: [
      { kind: "purchase", value: 350, success: true },
      { kind: "purchase", value: 350, success: true },
      { kind: "login", value: 70, success: true },
      { kind: "refund", value: 50, success: true },
      { kind: "security", value: 75, success: true }
    ],
    coupon: "VIP20",
    flags: ["verified", "trusted", "suspicious", "manual-review"]
  },
  {
    accountAgeDays: 31,
    plan: "basic",
    region: "UK",
    verified: false,
    requestedAmount: 400,
    events: [
      { kind: "purchase", value: 100, success: true },
      { kind: "purchase", value: 100, success: true },
      { kind: "purchase", value: 100, success: true },
      { kind: "login", value: 55, success: false }
    ],
    coupon: "OK",
    flags: ["verified"]
  },
  {
    accountAgeDays: 1200,
    plan: "enterprise",
    region: "US",
    verified: true,
    requestedAmount: 1500,
    events: [
      { kind: "purchase", value: 800, success: true },
      { kind: "purchase", value: 900, success: true },
      { kind: "login", value: 10, success: true },
      { kind: "support", value: 0, success: true },
      { kind: "security", value: 10, success: true }
    ],
    coupon: "SAFE16",
    flags: ["trusted", "verified"]
  },
  {
    accountAgeDays: 300,
    plan: "trial",
    region: "EEA",
    verified: false,
    requestedAmount: 60,
    events: [
      { kind: "purchase", value: 60, success: true },
      { kind: "refund", value: 60, success: true },
      { kind: "login", value: 15, success: true }
    ],
    coupon: "A",
    flags: ["suspicious"]
  },
  {
    accountAgeDays: 2000,
    plan: "basic",
    region: "EU",
    verified: true,
    requestedAmount: 100,
    events: [
      { kind: "login", value: 10, success: true },
      { kind: "login", value: 15, success: true }
    ],
    coupon: null,
    flags: ["verified", "trusted", "manual-review", "extra"]
  },
  {
    accountAgeDays: 60,
    plan: "pro",
    region: "APAC",
    verified: true,
    requestedAmount: 500,
    events: [
      { kind: "purchase", value: 100, success: true },
      { kind: "purchase", value: 100, success: false },
      { kind: "support", value: 0, success: false },
      { kind: "security", value: 30, success: false },
      { kind: "login", value: 30, success: false }
    ],
    coupon: "RISK",
    flags: ["verified"]
  },
  {
    accountAgeDays: 1000,
    plan: "enterprise",
    region: "CA",
    verified: true,
    requestedAmount: 900,
    events: [
      { kind: "purchase", value: 450, success: true },
      { kind: "purchase", value: 550, success: true },
      { kind: "refund", value: 200, success: true },
      { kind: "security", value: 85, success: false },
      { kind: "support", value: 0, success: false },
      { kind: "login", value: 90, success: false }
    ],
    coupon: "VIP12345",
    flags: ["trusted", "verified", "manual-review", "suspicious", "vip"]
  }


## EXPECTED OUTPUT
TRUST:11;RISK:31
TRUST:57;RISK:2
TRUST:120;RISK:9
TRUST:120;RISK:0
TRUST:0;RISK:100
TRUST:9;RISK:66
TRUST:115;RISK:0,
TRUST:44;RISK:100
TRUST:0;RISK:96
TRUST:107;RISK:0
TRUST:120;RISK:28
TRUST:0;RISK:100
TRUST:66;RISK:19
TRUST:120;RISK:38
TRUST:39;RISK:40
TRUST:120;RISK:0
TRUST:20;RISK:42
TRUST:89;RISK:6
TRUST:29;RISK:79
TRUST:120;RISK:61