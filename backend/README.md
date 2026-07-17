# HospitalMind AI — Backend

FastAPI backend scaffold for the HospitalMind AI platform.

## Run

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Endpoints (Phase 1)

- `GET /` — health check
- `GET /dashboard` — mock dashboard payload for the frontend

## Structure

```
backend/app/
  api/routes/          FastAPI route modules
  core/                config, logging, settings
  database/            SQLAlchemy models & session (Phase 2)
  digital_twin/        Twin state engine (Phase 2)
  forecasting/         Time-series & demand models (Phase 2)
  multi_agent/         Coordinated agents (Phase 2)
  reinforcement_learning/  RL policies (Phase 2)
  explainability/      SHAP / rationale generation (Phase 2)
  optimization/        OR-tools / MILP (Phase 2)
  schemas/             Pydantic schemas
  services/            Business logic
  utils/               Helpers
  main.py              App entrypoint
```
