"""HospitalMind AI — FastAPI backend entrypoint.

Run:
    uvicorn backend.app.main:app --reload --port 8000
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.routes import dashboard, health

app = FastAPI(
    title="HospitalMind AI",
    description="Autonomous AI Hospital Digital Twin Platform",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(dashboard.router)
