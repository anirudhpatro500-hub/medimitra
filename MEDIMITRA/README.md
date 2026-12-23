# MEDIMITRA — Customer Frontend (Demo)

**Har Dawai, Aapke Kareeb.** Find nearby pharmacies, search medicines, contact pharmacies directly.

## Run it
- Easiest: open `index.html` in a browser (works from file, no build tools).
- Or VS Code: right-click `index.html` → **Open with Live Server**.
- For the full investor demo, open `../index.html` (launcher for customer + store).

## What's inside
- Pages: home, emergency (no login), medicine search, pharmacy results/details, nearby, map, AI assistant (voice + safe demo replies), how-it-works, about, contact/feedback, login/register (demo OTP **123456**), profile, favourites, privacy, terms.
- Languages: English / हिन्दी / मराठी / ଓଡ଼ିଆ (header selector). Easy Mode + text resizing for elderly users.
- Search: brand/generic/category, partial + fuzzy spelling, recent searches (clearable).
- Location: permission only on tap, manual area/PIN fallback. Voice: Web Speech API with typing fallback.
- All pharmacy/stock data is **labelled sample data** in `data/`. Never presented as live/verified.

## Tech
HTML5 + CSS3 + Vanilla JS only. Google Fonts (Inter) with system fallback. No frameworks/build.

## Connect the real backend (FastAPI + MongoDB)
1. Set `window.MEDIMITRA_API_BASE = 'https://your-api.example.com'` before `js/api.js` loads (HTTPS only, no secrets in JS).
2. Implement endpoints documented in `js/api.js`: `/api/auth/*`, `/api/medicines/search`, `/api/pharmacies/nearby`, `/api/availability/search`, `/api/customer/*`.
3. Replace `data/demo-*.js` rendering with API responses; keep demo fallback for offline.
4. MongoDB collections suggestion: `pharmacies`, `medicines`, `inventory`, `enquiries`, `customers`, `favourites`.

## Before public launch
Real pharmacy verification, licence checks, legal review (privacy/terms), real OTP provider, map provider key (server-side/config), accessibility + device testing, remove/refresh all sample data.
