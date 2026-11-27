# GlobalBet

GlobalBet is a responsive sports match-centre and wallet/KYC interface prototype built with React and Vite.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel
Import this GitHub repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Important launch restrictions
This repository currently contains a **non-wagering visual prototype**. Fixtures and odds are illustrative. It does not authenticate users, accept deposits, credit bonuses, place bets, process withdrawals, or verify identity. The wallet is display-only and all payment/bet actions are disabled.

Before any real-money launch, obtain the required Kenyan licences and legal review; implement age and identity verification, responsible-gambling controls, secure server-side wallet/ledger accounting, fraud/AML controls, and a licensed payment provider. Never trust client-side payment callbacks or balance values. Withdrawals must remain blocked until KYC is verified by a trusted provider and the operator's compliance workflow approves them. Define bonus eligibility and wagering terms clearly before offering promotions.
