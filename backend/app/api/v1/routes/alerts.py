from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.response import success_response

from app.models.alert import TrafficAlert


router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"]
)


@router.get("/")
def get_alerts(
    db: Session = Depends(get_db)
):
    alerts = (
        db.query(TrafficAlert)
        .order_by(TrafficAlert.created_at.desc())
        .all()
    )

    result = []

    for alert in alerts:
        result.append({
            "id": alert.id,
            "route_id": alert.route_id,
            "alert_type": alert.alert_type,
            "severity": alert.severity,
            "message": alert.message,
            "confidence": alert.confidence,
            "created_at": alert.created_at,
        })

    return success_response(
        "Alerts fetched successfully",
        result
    )