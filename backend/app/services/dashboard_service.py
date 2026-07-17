"""Mock dashboard payload. Replace with database queries in Phase 2."""
from datetime import datetime


def build_dashboard_payload() -> dict:
    return {
        "generated_at": datetime.utcnow().isoformat() + "Z",
        "kpis": [
            {"label": "Total Patients", "value": 1284, "delta": "+3.2%", "trend": "up"},
            {"label": "Bed Occupancy", "value": "87%", "delta": "+1.4%", "trend": "up"},
            {"label": "ICU Occupancy", "value": "92%", "delta": "+2.1%", "trend": "up"},
            {"label": "Emergency Queue", "value": 24, "delta": "-4", "trend": "down"},
            {"label": "Doctors On Duty", "value": 86, "delta": "+2", "trend": "up"},
            {"label": "Nurses On Duty", "value": 214, "delta": "+5", "trend": "up"},
            {"label": "Avg Waiting Time", "value": "18m", "delta": "-3m", "trend": "down"},
            {"label": "Predicted Admissions", "value": 142, "delta": "next 24h", "trend": "up"},
        ],
        "digital_twin": [
            {"name": "Emergency", "current": 46, "capacity": 50, "status": "critical"},
            {"name": "ICU", "current": 23, "capacity": 25, "status": "critical"},
            {"name": "General Ward", "current": 178, "capacity": 220, "status": "healthy"},
            {"name": "Operation Theater", "current": 8, "capacity": 12, "status": "warning"},
            {"name": "Laboratory", "current": 34, "capacity": 60, "status": "healthy"},
            {"name": "Pharmacy", "current": 12, "capacity": 30, "status": "healthy"},
        ],
        "recommendations": [
            {"title": "Open Ward 3", "impact": "+40 beds", "confidence": 94, "priority": "high"},
            {"title": "Transfer 2 Nurses to ICU", "impact": "-12min wait", "confidence": 88, "priority": "high"},
            {"title": "Delay Elective Surgery", "impact": "Free 3 OTs", "confidence": 76, "priority": "medium"},
        ],
    }
