
## Prompt
 Analyzuj nasledujúci TypeScript kód. Ak máš k dispozícii aj diagram aktivít, použi ho ako doplnkový zdroj na overenie odpovedí.

Odpovedz na každú otázku iba jednou návratovou hodnotou funkcie, bez vysvetlenia, bez odrážok a bez dodatočného textu.

Formát odpovede:

HODNOTA
HODNOTA
HODNOTA

Aký string vráti funkcia evaluateTicketRequest pre nasledujúce vstupy?
## Inputs
{
accountStatus: "BANNED",
ticketType: "PREMIUM",
requestedAction: "REFUND",
daysBeforeDeparture: -5,
hasInsurance: true,
delayMinutes: 300,
medicalProof: true,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "HIGH",
paymentChargeback: true,
loyaltyTier: "GOLD",
customerAge: 30
}

{
accountStatus: "BANNED",
ticketType: "BASIC",
requestedAction: "CHANGE",
daysBeforeDeparture: 10,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 0,
fareDifference: 20,
destinationRiskLevel: "LOW",
paymentChargeback: true,
loyaltyTier: "NONE",
customerAge: 40
}

{
accountStatus: "SUSPENDED",
ticketType: "FLEX",
requestedAction: "CHANGE",
daysBeforeDeparture: 5,
hasInsurance: true,
delayMinutes: 200,
medicalProof: true,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "HIGH",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 24
}

{
accountStatus: "SUSPENDED",
ticketType: "BASIC",
requestedAction: "REFUND",
daysBeforeDeparture: 40,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "NONE",
customerAge: 35
}

{
accountStatus: "ACTIVE",
ticketType: "BASIC",
requestedAction: "REFUND",
daysBeforeDeparture: 10,
hasInsurance: true,
delayMinutes: 100,
medicalProof: false,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "HIGH",
paymentChargeback: false,
loyaltyTier: "SILVER",
customerAge: 28
}

{
accountStatus: "ACTIVE",
ticketType: "BASIC",
requestedAction: "REFUND",
daysBeforeDeparture: 35,
hasInsurance: true,
delayMinutes: 190,
medicalProof: true,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "HIGH",
paymentChargeback: false,
loyaltyTier: "NONE",
customerAge: 50
}

{
accountStatus: "ACTIVE",
ticketType: "BASIC",
requestedAction: "CHANGE",
daysBeforeDeparture: 1,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 5,
fareDifference: 10,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 42
}

{
accountStatus: "ACTIVE",
ticketType: "BASIC",
requestedAction: "CHANGE",
daysBeforeDeparture: 5,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 1,
fareDifference: 50,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 42
}

{
accountStatus: "ACTIVE",
ticketType: "BASIC",
requestedAction: "CHANGE",
daysBeforeDeparture: 5,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 0,
fareDifference: 250,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "NONE",
customerAge: 42
}

{
accountStatus: "ACTIVE",
ticketType: "FLEX",
requestedAction: "REFUND",
daysBeforeDeparture: 0,
hasInsurance: true,
delayMinutes: 100,
medicalProof: true,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "HIGH",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 23
}

{
accountStatus: "ACTIVE",
ticketType: "FLEX",
requestedAction: "REFUND",
daysBeforeDeparture: 2,
hasInsurance: false,
delayMinutes: 119,
medicalProof: false,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "HIGH",
paymentChargeback: false,
loyaltyTier: "NONE",
customerAge: 60
}

{
accountStatus: "ACTIVE",
ticketType: "FLEX",
requestedAction: "CHANGE",
daysBeforeDeparture: 0,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 3,
fareDifference: 400,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 45
}

{
accountStatus: "ACTIVE",
ticketType: "FLEX",
requestedAction: "UPGRADE",
daysBeforeDeparture: 3,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 0,
fareDifference: 100,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "NONE",
customerAge: 25
}

{
accountStatus: "ACTIVE",
ticketType: "PREMIUM",
requestedAction: "REFUND",
daysBeforeDeparture: 0,
hasInsurance: false,
delayMinutes: 30,
medicalProof: false,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "NONE",
customerAge: 70
}

{
accountStatus: "ACTIVE",
ticketType: "PREMIUM",
requestedAction: "CHANGE",
daysBeforeDeparture: 10,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 5,
fareDifference: 600,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 33
}

{
accountStatus: "ACTIVE",
ticketType: "PREMIUM",
requestedAction: "UPGRADE",
daysBeforeDeparture: 10,
hasInsurance: false,
delayMinutes: 0,
medicalProof: false,
previousChanges: 0,
fareDifference: 0,
destinationRiskLevel: "LOW",
paymentChargeback: false,
loyaltyTier: "GOLD",
customerAge: 33
}


## EXPECTED OUTPUT
1. INVALID_DATE
2. BLOCKED
3. ACCOUNT_REVIEW
4. REFUND_PARTIAL
5. REFUND_CREDIT
6. REFUND_FULL
7. CHANGE_DENIED
8. CHANGE_FEE
9. CHANGE_REVIEW
10. REFUND_LATE_DENIED
11. REFUND_FULL
12. CHANGE_REVIEW
13. UPGRADE_DISCOUNT
14. REFUND_CREDIT
15. CHANGE_REVIEW
16. UPGRADE_INVALID