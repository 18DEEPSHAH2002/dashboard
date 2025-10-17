from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from datetime import datetime
import os

app = FastAPI(
    title="Task Dashboard API",
    description="Backend API to serve task data from Google Sheets",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

SHEET_ID = os.environ.get("SHEET_ID", "14howESk1k414yH06e_hG8mCE0HYUcR5VFTnbro4IdiU")
GID = os.environ.get("SHEET_GID", "345729707")
URL = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv&gid={GID}"

def standardize_priority(p):
    p = str(p).lower()
    if "most urgent" in p: return "most urgent"
    if "high" in p: return "high"
    if "medium" in p: return "medium"
    return "unknown"

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/data")
def get_data():
    try:
        df = pd.read_csv(URL)
    except Exception as e:
        return {"error": "Failed to fetch sheet", "detail": str(e)}

    # Basic cleaning
    df.columns = df.columns.str.strip()
    if 'Entry Date' in df.columns:
        df['Entry Date'] = pd.to_datetime(df['Entry Date'], errors='coerce')
    for col in ['Priority', 'Status', 'Dealing Branch', 'Marked to Officer']:
        if col in df.columns:
            df[col] = df[col].astype(str).str.strip().str.lower().replace(['', 'nan', 'none'], 'unknown')

    if 'File' in df.columns:
        df['File'] = df['File'].astype(str).str.strip().replace(['nan', 'none'], '')

    if 'Priority' in df.columns:
        df['Priority'] = df['Priority'].apply(standardize_priority)

    if 'Entry Date' in df.columns:
        df['Days Pending'] = (datetime.now() - df['Entry Date']).dt.days.fillna(0).astype(int)
    else:
        df['Days Pending'] = 0

    # Return JSON records
    return {"records": df.to_dict(orient="records")}
