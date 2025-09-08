# EcoPoints Monorepo

A hybrid mobile app (React Native + Expo) with a Python Flask backend.

- `mobile/`: Expo React Native app (Firebase Auth, UI screens)
- `server/`: Flask backend (Points Engine, Rewards, News, AI Plant Analyzer stubs)

## Prerequisites
- Node.js LTS + npm or yarn
- Python 3.10+
- (Optional) PostgreSQL (SQLite used by default for local dev)

## Getting Started

### Mobile (Expo)
1. Open a terminal in `mobile/`
2. Install deps: `npm install` (or `yarn`)
3. Set Firebase config in `src/services/firebase.ts`
4. Start: `npm start` and follow Expo prompts

### Backend (Flask)
1. Open a terminal in `server/`
2. Create venv: `python -m venv .venv` and activate it
   - Windows: `.venv\\Scripts\\activate`
   - macOS/Linux: `source .venv/bin/activate`
3. Install deps: `pip install -r requirements.txt`
4. Copy `.env.example` to `.env` and adjust if needed (SQLite by default)
5. Initialize DB (first time):
   - `set FLASK_APP=app.py` (Windows) or `export FLASK_APP=app.py` (macOS/Linux)
   - `flask db init`
   - `flask db migrate -m "init"`
   - `flask db upgrade`
6. Run: `python app.py` (starts on http://127.0.0.1:5000)

The mobile app uses the backend URL from `mobile/app.json` (`extra.apiUrl`).

## Next Steps
- Wire up remaining RN screens (QR/Digital ID, Rewards, Plant Upload, News)
- Connect mobile flows to backend APIs
- Replace AI analyzer stub with a real model
- Add Admin Dashboard (web)
