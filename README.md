# ✈ FLIGHT 404 — MURDER MYSTERY STUDYATHON
### Deploy to Vercel · Share One URL · Everyone Investigates

---

## 🚀 DEPLOY TO VERCEL (recommended — share one URL with everyone)

### Step 1 — Push to GitHub
1. Create a new GitHub repository (can be private)
2. Upload all files in this folder to it

### Step 2 — Import in Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repository
3. Click **Deploy** (no build settings needed)

### Step 3 — Add a KV Database (for game state persistence)
1. In your Vercel project → **Storage** tab → **Create Database** → **KV**
2. Name it anything (e.g. `f404-kv`) → Create & Connect
3. Vercel automatically adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` to your project

### Step 4 — Set environment variables (optional)
In Vercel project settings → **Environment Variables**:

| Variable | Default | Description |
|---|---|---|
| `ADMIN_USER` | `volunteer` | Admin login username |
| `ADMIN_PASS` | `F404Admin2024` | Admin login password |
| `COOKIE_SECRET` | *(auto)* | Change for extra security |

### Step 5 — Share!
Your URL (e.g. `https://f404.vercel.app`) is the participant URL.  
Admin panel: `https://f404.vercel.app/admin.html`

---

## 💻 RUNNING LOCALLY (no internet required)

### Requirements
- Node.js 18+ — download from [nodejs.org](https://nodejs.org)
- No Visual Studio, no Python, no build tools needed ✅

### Steps
```bash
npm install
npm start
```

Then open:
- Participants: http://localhost:3000
- Admin: http://localhost:3000/admin.html

State is saved to `.f404-store.json` locally.

---

## 🔐 ADMIN LOGIN

| Field | Default |
|---|---|
| Username | `volunteer` |
| Password | `F404Admin2024` |

---

## ⏱ LAYER UNLOCK SCHEDULE

| Layer | Name | Unlocks At |
|---|---|---|
| 1 | Flight Telemetry | T+0:00 (immediately) |
| 2 | Passenger Manifest | T+30 min |
| 2B | Passport Database | T+30 min |
| 3 | Fuel Logs | T+60 min |
| 4 | ATC Logs | T+90 min |
| 5 | Insurance Claims | T+120 min |
| 6 | Cargo CCTV | T+150 min |
| 7 | Medical Examiner | T+180 min |

---

## 🎛 ADMIN PANEL

The volunteer can at any time:
- **Force unlock any layer** — bypass the timer for any team with technical issues
- **Force lock any layer** — lock it back if unlocked too early
- **Revert to timer** — hand control back to the countdown
- **Shift the clock** — e.g. +15 min if you started late
- **Unlock All / Lock All** — emergency bulk controls
- **Full game reset** — restart clock, clear all submissions
- **View all submissions** live as teams file them
- **Export CSV** of all submissions

---

## 🎯 THE ANSWER (for volunteers only)

```
CULPRIT : Dr. Elena Vasquez (PAX002, Seat 3B, Spanish Biochemist)
METHOD  : Tetrodotoxin extracted from cargo container CONT-JP-007
          (Yuki Tanaka's fugu/puffer fish research specimens)
MOTIVE  : $2,000,000 life insurance policy on victim Victor Harman
          — filed the morning after his death
```

Key evidence trail:
1. **Layer 2B** — Vasquez's passport flagged: 3 Japan trips, declared toxin-bearing specimens
2. **Layer 6** — CCTV: Vasquez entered cargo hold 03:43–03:46 UTC, opened CONT-JP-007
3. **Layer 4** — ATC: Phone call from Seat 3B: *"Package has been delivered"* at 03:52 UTC
4. **Layer 5** — Insurance: $2M claim on Harman filed same day as landing
5. **Layer 7** — Medical: Tetrodotoxin confirmed, fatal dose, oral ingestion

---

## 🔄 REPLACING WITH YOUR REAL DATA

1. Open `lib/db.js`
2. Find each `seed___()` function
3. Replace the data arrays with your actual Excel data
4. Re-deploy (Vercel auto-deploys on git push)

---

## 🗄 AVAILABLE SQL TABLES

| Table | Layer |
|---|---|
| `flight_telemetry` | 1 |
| `passenger_manifest` | 2 |
| `passport_database` | 2B |
| `fuel_logs` | 3 |
| `atc_logs` | 4 |
| `insurance_claims` | 5 |
| `cargo_cctv` | 6 |
| `medical_examiner` | 7 |

Participants query via the built-in SQL console. Only SELECT is allowed. Only unlocked tables can be queried.

---

## ⚙ WHY NO NATIVE DEPENDENCIES?

This version uses **`sql.js`** (SQLite compiled to WebAssembly) instead of `better-sqlite3`. It works without Visual Studio, Python, or any C++ build tools — on Windows, Mac, Linux, and Vercel.

*Built for the FLIGHT 404 Studyathon ✈*
