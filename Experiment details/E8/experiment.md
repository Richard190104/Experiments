  ## Prompt
  Analyzuj nasledujúci Kód / diagram. 
  Odpovedz na každú otázku iba jednou návratovou hodnotou funkcie, bez vysvetlenia, bez odrážok a bez dodatočného textu.
  
  Formát odpovede:
  HODNOTA
  HODNOTA
  HODNOTA
  
  Aký string vráti funkcia evaluateTicketRequest pre nasledujúce vstupy?


  ## Inputs
  {
    membershipDays: 5,
    tier: "bronze",
    region: "EU",
    verified: false,
    requestValue: 100,
    actions: [
      { kind: "view", amount: 0, ok: true },
      { kind: "order", amount: 80, ok: true }
    ],
    promoCode: null,
    tags: []
  },
  {
    membershipDays: 90,
    tier: "silver",
    region: "US",
    verified: true,
    requestValue: 200,
    actions: [
      { kind: "order", amount: 250, ok: true },
      { kind: "review", amount: 5, ok: true },
      { kind: "view", amount: 0, ok: true }
    ],
    promoCode: "SAFE",
    tags: ["loyal"]
  },
  {
    membershipDays: 1200,
    tier: "platinum",
    region: "EEA",
    verified: true,
    requestValue: 1000,
    actions: [
      { kind: "order", amount: 700, ok: true },
      { kind: "order", amount: 600, ok: true },
      { kind: "cancel", amount: 150, ok: true },
      { kind: "review", amount: 5, ok: true }
    ],
    promoCode: "BOOST99",
    tags: ["loyal", "staff", "vip", "beta"]
  },
  {
    membershipDays: -1,
    tier: "bronze",
    region: "XX",
    verified: false,
    requestValue: 50,
    actions: [
      { kind: "alert", amount: 90, ok: false },
      { kind: "order", amount: -10, ok: true },
      { kind: "view", amount: 0, ok: false }
    ],
    promoCode: "WARN",
    tags: ["abuse"]
  },
  {
    membershipDays: 30,
    tier: "gold",
    region: "APAC",
    verified: true,
    requestValue: 700,
    actions: [
      { kind: "order", amount: 300, ok: true },
      { kind: "cancel", amount: 200, ok: true },
      { kind: "alert", amount: 40, ok: true }
    ],
    promoCode: "code5",
    tags: ["manual"]
  },
  {
    membershipDays: 400,
    tier: "silver",
    region: "CA",
    verified: false,
    requestValue: 0,
    actions: [],
    promoCode: "",
    tags: []
  },
  {
    membershipDays: 181,
    tier: "gold",
    region: "EU",
    verified: true,
    requestValue: 600,
    actions: [
      { kind: "order", amount: 400, ok: true },
      { kind: "order", amount: 150, ok: false },
      { kind: "review", amount: 2, ok: false },
      { kind: "view", amount: 0, ok: true }
    ],
    promoCode: "BOOST1",
    tags: ["loyal"]
  },
  {
    membershipDays: 15,
    tier: "bronze",
    region: "LATAM",
    verified: false,
    requestValue: 1200,
    actions: [
      { kind: "order", amount: 100, ok: true },
      { kind: "order", amount: 100, ok: false },
      { kind: "alert", amount: 75, ok: false },
      { kind: "cancel", amount: 300, ok: true }
    ],
    promoCode: "RISKWARN",
    tags: ["abuse", "manual"]
  },
  {
    membershipDays: 1001,
    tier: "platinum",
    region: "US",
    verified: true,
    requestValue: 500,
    actions: [
      { kind: "order", amount: 500, ok: true },
      { kind: "review", amount: 4, ok: true },
      { kind: "view", amount: 0, ok: true },
      { kind: "alert", amount: 20, ok: true }
    ],
    promoCode: "safe22",
    tags: ["staff", "loyal"]
  },
  {
    membershipDays: 13,
    tier: "silver",
    region: "EEA",
    verified: false,
    requestValue: 100,
    actions: [
      { kind: "view", amount: 0, ok: false },
      { kind: "view", amount: 0, ok: false },
      { kind: "review", amount: 1, ok: false }
    ],
    promoCode: "abc",
    tags: ["manual"]
  },
  {
    membershipDays: 600,
    tier: "gold",
    region: "OTHER",
    verified: true,
    requestValue: 1600,
    actions: [
      { kind: "order", amount: 800, ok: true },
      { kind: "order", amount: 500, ok: true },
      { kind: "cancel", amount: 250, ok: true },
      { kind: "cancel", amount: 100, ok: true },
      { kind: "alert", amount: 80, ok: false }
    ],
    promoCode: "BOOST123",
    tags: ["verified", "manual", "abuse", "x"]
  },
  {
    membershipDays: 2500,
    tier: "platinum",
    region: "APAC",
    verified: true,
    requestValue: 2000,
    actions: [
      { kind: "order", amount: 1000, ok: true },
      { kind: "order", amount: 900, ok: true },
      { kind: "order", amount: 50, ok: false },
      { kind: "review", amount: 5, ok: true }
    ],
    promoCode: "SAFE777",
    tags: ["loyal", "staff"]
  },
  {
    membershipDays: 70,
    tier: "silver",
    region: "EU",
    verified: false,
    requestValue: 50,
    actions: [
      { kind: "cancel", amount: 500, ok: true },
      { kind: "cancel", amount: 200, ok: true },
      { kind: "alert", amount: 10, ok: true }
    ],
    promoCode: null,
    tags: ["blacklist"]
  },
  {
    membershipDays: 300,
    tier: "gold",
    region: "CA",
    verified: true,
    requestValue: 300,
    actions: [
      { kind: "order", amount: 100, ok: true },
      { kind: "order", amount: 100, ok: true },
      { kind: "order", amount: 100, ok: true },
      { kind: "review", amount: 3, ok: true }
    ],
    promoCode: "HELLO",
    tags: ["verified"]
  },
  {
    membershipDays: 20,
    tier: "bronze",
    region: "US",
    verified: false,
    requestValue: 50,
    actions: [
      { kind: "order", amount: 60, ok: true },
      { kind: "alert", amount: 100, ok: false },
      { kind: "order", amount: 20, ok: false },
      { kind: "review", amount: 1, ok: false }
    ],
    promoCode: "BOOST4",
    tags: []
  },
  {
    membershipDays: 800,
    tier: "platinum",
    region: "EU",
    verified: true,
    requestValue: 700,
    actions: [
      { kind: "order", amount: 300, ok: true },
      { kind: "order", amount: 300, ok: true },
      { kind: "order", amount: 300, ok: true },
      { kind: "view", amount: 0, ok: true },
      { kind: "review", amount: 5, ok: true }
    ],
    promoCode: "VIP",
    tags: ["loyal", "verified", "extra", "staff"]
  },
  {
    membershipDays: 0,
    tier: "bronze",
    region: "APAC",
    verified: false,
    requestValue: 10,
    actions: [
      { kind: "order", amount: 5, ok: true }
    ],
    promoCode: "NOWARN",
    tags: []
  },
  {
    membershipDays: 365,
    tier: "silver",
    region: "UK",
    verified: false,
    requestValue: 650,
    actions: [
      { kind: "order", amount: 650, ok: true },
      { kind: "cancel", amount: 50, ok: true },
      { kind: "review", amount: 4, ok: true }
    ],
    promoCode: "SAFE",
    tags: ["loyal", "manual"]
  },
  {
    membershipDays: 40,
    tier: "gold",
    region: "EU",
    verified: true,
    requestValue: 100,
    actions: [
      { kind: "order", amount: 100, ok: false },
      { kind: "view", amount: 0, ok: false },
      { kind: "review", amount: 0, ok: false },
      { kind: "alert", amount: 70, ok: false }
    ],
    promoCode: "RISK",
    tags: ["verified", "abuse"]
  },
  {
    membershipDays: 1500,
    tier: "platinum",
    region: "CA",
    verified: true,
    requestValue: 1000,
    actions: [
      { kind: "order", amount: 450, ok: true },
      { kind: "order", amount: 550, ok: true },
      { kind: "cancel", amount: 100, ok: true },
      { kind: "alert", amount: 60, ok: true },
      { kind: "review", amount: 4, ok: true }
    ],
    promoCode: "BOOST55",
    tags: ["loyal", "manual", "staff", "abuse"]
  }

## EXPECTED OUTPUT
SCORE:15;PENALTY:21
SCORE:75;PENALTY:0
SCORE:130;PENALTY:0
SCORE:0;PENALTY:120
SCORE:42;PENALTY:50
SCORE:36;PENALTY:19
SCORE:91;PENALTY:3
SCORE:0;PENALTY:120
SCORE:130;PENALTY:0
SCORE:12;PENALTY:66
SCORE:72;PENALTY:113
SCORE:130;PENALTY:0
SCORE:0;PENALTY:120
SCORE:69;PENALTY:0
SCORE:24;PENALTY:64
SCORE:130;PENALTY:0
SCORE:4;PENALTY:46
SCORE:92;PENALTY:32
SCORE:5;PENALTY:93
SCORE:130;PENALTY:31