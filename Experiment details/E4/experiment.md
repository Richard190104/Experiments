## Prompt
Analyzuj nasledujúci kód. Ak k nemu máš k dispozícií diagram, pomôž si ním pri analýze a overovaní odpovedí. 
Pre každý vstup urč, akú hodnotu vráti funkcia.Odpovedaj iba vo formáte:
 HODNOTA
 HODNOTA
 HODNOTA
 Nepíš vysvetlenia.
 Aký string vráti funkcia evaluateRiskAccess pre tieto vstupy?

## Inputs
  {
    userId: "alpha7",
    region: "eu",
    accountAgeDays: 3,
    tier: "trial",
    events: [],
    deviceIds: [],
    tags: [],
    code: null
  },
  {
    userId: "bravo22",
    region: "US",
    accountAgeDays: 45,
    tier: "starter",
    events: [
      { amount: 19, status: "success" },
      { amount: 18, status: "success" }
    ],
    deviceIds: ["d1", "d1"],
    tags: ["verified"],
    code: "safe12"
  },
  {
    userId: "cX900",
    region: "APAC",
    accountAgeDays: 800,
    tier: "growth",
    events: [
      { amount: 600, status: "success" },
      { amount: 30, status: "failed" },
      { amount: 40, status: "refunded" }
    ],
    deviceIds: ["a", "b", "c"],
    tags: ["trusted", "verified"],
    code: "plus-9"
  },
  {
    userId: "delta",
    region: "LATAM",
    accountAgeDays: 20,
    tier: "vip",
    events: [
      { amount: 0, status: "failed" },
      { amount: 0, status: "failed" },
      { amount: 10, status: "refunded" }
    ],
    deviceIds: ["x"],
    tags: ["verified", "manual-review"],
    code: "abcx"
  },
  {
    userId: "echo4444",
    region: "EEA",
    accountAgeDays: 1600,
    tier: "scale",
    events: [
      { amount: 100, status: "success" },
      { amount: 200, status: "success" },
      { amount: 300, status: "success" },
      { amount: 10, status: "failed" },
      { amount: 15, status: "failed" },
      { amount: 20, status: "refunded" }
    ],
    deviceIds: ["p", "q", "r", "s", "t"],
    tags: ["verified", "trusted", "beta", "staff", "extra"],
    code: "SAFE999"
  },
  {
    userId: "foxtrot",
    region: "CA",
    accountAgeDays: 365,
    tier: "trial",
    events: [
      { amount: 5, status: "success" },
      { amount: 6, status: "success" },
      { amount: 7, status: "success" },
      { amount: 8, status: "success" },
      { amount: 9, status: "success" },
      { amount: 10, status: "success" }
    ],
    deviceIds: ["m", "n"],
    tags: ["bot", "verified"],
    code: ""
  },
  {
    userId: "g123",
    region: "Mars",
    accountAgeDays: 2000,
    tier: "vip",
    events: [
      { amount: 700, status: "success" }
    ],
    deviceIds: ["z", "z", "y"],
    tags: ["trusted"],
    code: "VIPX"
  },
  {
    userId: "hotel99",
    region: "EU",
    accountAgeDays: 29,
    tier: "growth",
    events: [
      { amount: 1000, status: "success" },
      { amount: 1, status: "failed" }
    ],
    deviceIds: ["a1", "a2", "a3", "a4"],
    tags: ["chargeback", "verified"],
    code: "plus777"
  },
  {
    userId: "india",
    region: "US",
    accountAgeDays: 400,
    tier: "starter",
    events: [],
    deviceIds: ["solo"],
    tags: ["manual-review"],
    code: "NOPE"
  },
  {
    userId: "juliet123",
    region: "APAC",
    accountAgeDays: 120,
    tier: "scale",
    events: [
      { amount: 50, status: "success" },
      { amount: 50, status: "success" },
      { amount: 50, status: "success" },
      { amount: 50, status: "success" },
      { amount: 50, status: "success" }
    ],
    deviceIds: ["d1", "d2", "d3"],
    tags: ["verified", "trusted", "manual-review", "x", "y"],
    code: "safe000"
  },
  {
    userId: "kilo",
    region: " eu ",
    accountAgeDays: 1501,
    tier: "vip",
    events: [
      { amount: 499, status: "success" },
      { amount: 2, status: "refunded" }
    ],
    deviceIds: ["a", "b", "b"],
    tags: ["staff", "bot", "verified", "trusted", "manual-review"],
    code: "A1B2C3"
  },
  {
    userId: "lima77",
    region: "OTHER",
    accountAgeDays: 0,
    tier: "scale",
    events: [],
    deviceIds: [],
    tags: ["verified"],
    code: "plus"
  },
  {
    userId: "mike5",
    region: "CA",
    accountAgeDays: 7,
    tier: "starter",
    events: [
      { amount: 20, status: "failed" },
      { amount: 25, status: "failed" },
      { amount: 30, status: "refunded" }
    ],
    deviceIds: ["u", "v"],
    tags: ["chargeback", "bot"],
    code: "xxx"
  },
  {
    userId: "november",
    region: "EEA",
    accountAgeDays: 366,
    tier: "growth",
    events: [
      { amount: 500, status: "success" },
      { amount: 500, status: "success" },
      { amount: 500, status: "success" }
    ],
    deviceIds: ["1", "2", "3", "4"],
    tags: ["verified", "trusted", "vip-ish"],
    code: "SAFE56"
  },
  {
    userId: "oscar2026",
    region: "APAC",
    accountAgeDays: 31,
    tier: "vip",
    events: [
      { amount: 12, status: "success" },
      { amount: 13, status: "success" },
      { amount: 14, status: "success" },
      { amount: 15, status: "success" },
      { amount: 16, status: "success" },
      { amount: 17, status: "success" }
    ],
    deviceIds: ["a", "a", "a"],
    tags: ["verified", "trusted", "extra", "manual-review", "bot"],
    code: "lastX"
  },
  {
    userId: "papa",
    region: "US",
    accountAgeDays: 9999,
    tier: "vip",
    events: [
      { amount: 999, status: "success" },
      { amount: 999, status: "success" },
      { amount: 1, status: "failed" },
      { amount: 1, status: "refunded" },
      { amount: 1, status: "failed" },
      { amount: 1, status: "success" }
    ],
    deviceIds: ["a", "b", "c", "d", "e", "f"],
    tags: ["verified", "trusted", "staff", "alpha", "beta"],
    code: "SAFE8888"
  },
  {
    userId: "quebec",
    region: "EU",
    accountAgeDays: 30,
    tier: "trial",
    events: [
      { amount: 49, status: "success" }
    ],
    deviceIds: ["q"],
    tags: [],
    code: "abc"
  },
  {
    userId: "romeo88",
    region: "LATAM",
    accountAgeDays: 600,
    tier: "starter",
    events: [
      { amount: 18, status: "success" },
      { amount: 18, status: "success" },
      { amount: 18, status: "success" },
      { amount: 18, status: "success" }
    ],
    deviceIds: ["r1", "r2"],
    tags: ["verified", "trusted", "manual-review"],
    code: "PLUS"
  },
  {
    userId: "sierra0",
    region: "CA",
    accountAgeDays: 6,
    tier: "vip",
    events: [
      { amount: 0, status: "success" }
    ],
    deviceIds: ["s1", "s2", "s3"],
    tags: ["verified", "trusted"],
    code: "SAFE"
  },
  {
    userId: "tango333",
    region: "EEA",
    accountAgeDays: 250,
    tier: "scale",
    events: [
      { amount: 250, status: "success" },
      { amount: 260, status: "success" },
      { amount: 270, status: "failed" },
      { amount: 280, status: "refunded" },
      { amount: 290, status: "success" },
      { amount: 300, status: "success" }
    ],
    deviceIds: ["x1", "x2", "x3", "x4"],
    tags: ["verified", "trusted", "manual-review", "chargeback", "bot", "staff"],
    code: "bad999x"
  }

  ## EXPECTED OUTPUTS
  BLOCK:-23:R
  OK:41:N
  STRONG:118:B
  BLOCK:-42:XF
  ELITE:178:RFS
  WEAK:21:N
  STRONG:80:XB
  OK:47:RB
  WEAK:18:N
  STRONG:89:N
  STRONG:100:RS
  WEAK:15:X
  BLOCK:-112:F
  ELITE:193:RB
  WEAK:4:N
  ELITE:229:BFS
  WEAK:17:R
  OK:47:X
  OK:58:N
  OK:65:RS
