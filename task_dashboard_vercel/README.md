Task Dashboard - React (frontend) + FastAPI (backend)
=====================================================

This repository contains two folders:
  - backend : FastAPI app that reads Google Sheet CSV and exposes /data
  - frontend: React app (Create React App style) that consumes the backend

Quick start (local):
  1. Start backend:
     cd backend
     python -m venv .venv
     source .venv/bin/activate  # or .venv\Scripts\activate on Windows
     pip install -r requirements.txt
     uvicorn main:app --reload --port 8000

  2. Start frontend:
     cd frontend
     npm install
     copy .env.example to .env.local and set REACT_APP_BACKEND_URL=http://localhost:8000
     npm start

Deploying:
  - Deploy backend to Render, Railway, Fly, or Vercel Serverless (make sure to set SHEET_ID/SHEET_GID env vars if needed).
  - Deploy frontend to Vercel (connect to the frontend folder repo); set env var REACT_APP_BACKEND_URL to the deployed backend URL.
