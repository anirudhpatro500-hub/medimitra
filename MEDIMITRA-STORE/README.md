# MEDIMITRA Store — Pharmacy Owner Portal (Frontend-Only Demo)

## Run it
Open `index.html`, or use VS Code Live Server. Full demo launcher: `../index.html`.

## Demo login
Mobile **9999999999** · OTP **123456** — clearly demo, no real authentication/SMS.

## Features (all working locally)
Multi-step registration + verification-status, dashboard KPIs/chart/alerts, pharmacy profile with live public-listing preview, branches CRUD, medicines CRUD + search/filter, inventory (+/−/set/out-of-stock, low-stock & expiry, history auto-logged), enquiries inbox + simulated replies, opening hours, staff CRUD, notifications, analytics, CSV report export, subscription preview (illustrative, no payments), settings (language/text/contrast), reset demo data.
Data persists in `localStorage` (non-sensitive demo data only). **No backend, database, OTP, payment or customer messaging is connected.**

## Production path
FastAPI + MongoDB APIs, real OTP + role-based access, verified onboarding, audit logs. See customer README for endpoint plan.
