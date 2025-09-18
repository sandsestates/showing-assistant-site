# Showing Assistant Packages – S&S Estates

A one-page website (React + Vite + Tailwind) to sell monthly **showing assistant** packages with built-in mileage rules and scheduling links.

## ✨ Features
- Pricing tiers with included mileage and extra charges
- Mileage estimator widget
- Calendly scheduling button
- Stripe Payment Link buttons (replace placeholders)
- Monthly expiration, cancellation, rush/weekend terms
- Clean, mobile-friendly design (Tailwind)

## 🚀 Quickstart (local)
```bash
npm install
npm run dev
```
Open the printed URL (e.g. http://localhost:5173).

## 🔗 Configure links
- In `src/App.tsx`, edit:
  - `BUSINESS` (name, phone, email, base city/zip, Calendly link)
  - `STRIPE_LINKS` (paste your Stripe Payment Links for each tier)

## 🛫 Deploy to Vercel
1. Push this folder to a **new GitHub repo**.
2. Go to https://vercel.com → **New Project** → import your repo.
3. Framework preset: **Vite** (auto-detected). Build command: `vite build`. Output: `dist/`.
4. Deploy and connect a custom domain when ready.

## 🧰 Stack
- React 18, Vite 5, Tailwind 3, TypeScript
