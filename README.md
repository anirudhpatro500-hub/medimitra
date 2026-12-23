# MEDIMITRA — Har Dawai, Aapke Kareeb

India's neighbourhood pharmacy discovery platform. Find nearby pharmacies, search medicines, and call the right pharmacy — anytime, in your language.

**Live demo:** https://medimitra-demo.vercel.app
**Customer app:** https://medimitra-demo.vercel.app/MEDIMITRA/
**Pharmacy owner portal:** https://medimitra-demo.vercel.app/MEDIMITRA-STORE/

## What is inside

- `index.html` — launcher (customer demo + owner portal)
- `MEDIMITRA/` — Customer frontend: emergency pharmacy finder (no login), medicine search (brand/generic/voice), nearby pharmacies, AI assistant (Hindi/Marathi/Odia/English), Easy Mode for elderly users, favourites, demo OTP login
- `MEDIMITRA-STORE/` — Pharmacy owner portal: dashboard, medicines, inventory with low-stock alerts, customer enquiries, branches, staff, analytics, reports, subscription
  - Demo login: mobile `9999999999`, OTP `123456` (demo only, no real authentication)
- `INVESTOR-DEMO-GUIDE.html` — 5-minute investor demo script
- `DESIGN-SYSTEM.md` — brand colours, typography, components

## Pricing (illustrative demo plans)

| Side | Plan | Price |
|---|---|---|
| Pharmacy | Basic (20-day free trial) | ₹187/month |
| Pharmacy | Growth | ₹447/month |
| Pharmacy | Multi-Branch | ₹897/month |
| Customer | Premium Family | ₹99/month |
| Customer | Emergency finder | Always free |

## Tech

Frontend-only demo: HTML5, CSS3, Vanilla JavaScript. No build tools — open `index.html` or use VS Code Live Server.
Sample data is clearly labelled. No backend, payments, or real OTP in this demo.
Production path: Python FastAPI + MongoDB (integration points in `MEDIMITRA/js/api.js`).

## Safety

- MEDIMITRA is not a government platform and not an emergency medical service.
- For life-threatening emergencies, call **112**.
- Always call the pharmacy to confirm stock before travelling.
- The assistant does not diagnose or prescribe.

© 2026 MEDIMITRA (demo)
