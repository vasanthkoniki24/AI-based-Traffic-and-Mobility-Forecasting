from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.response import success_response
from app.core.exceptions import BadRequestException
from app.services.anomaly_service import AnomalyService


router = APIRouter(prefix="/anomalies", tags=["Anomaly Detection"])


@router.get("/")
def detect_anomalies(
    route_id: str | None = None,
    db: Session = Depends(get_db)
):
    try:
        data = AnomalyService.detect_anomalies(db, route_id)
        return success_response("Anomalies detected successfully", data)
    except ValueError as e:
        raise BadRequestException(str(e))