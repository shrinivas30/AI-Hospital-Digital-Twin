from fastapi import APIRouter

from backend.app.services import dashboard_service

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("")
def get_dashboard():
    """Return aggregated KPIs, charts and twin data for the command center."""
    return dashboard_service.build_dashboard_payload()
