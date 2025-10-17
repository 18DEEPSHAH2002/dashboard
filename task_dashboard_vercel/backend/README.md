Backend (FastAPI) for Task Dashboard
------------------------------------

How to run locally:
  1. Create a virtual env: python -m venv .venv
  2. Activate it: source .venv/bin/activate  (mac/linux) or .venv\Scripts\activate (windows)
  3. Install: pip install -r requirements.txt
  4. Run: uvicorn main:app --host 0.0.0.0 --port 8000

Environment variables:
  SHEET_ID  - (optional) Google Sheet ID. Defaults to the one embedded.
  SHEET_GID - (optional) Sheet GID. Defaults to the one embedded.

Deploying:
  - You can deploy the backend to Render, Railway, Fly.io, or Vercel Serverless Functions.
  - If deploying to Vercel as Serverless, adapt to the serverless entry as required.
