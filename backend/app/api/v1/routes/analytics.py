from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.response import success_response
from app.services.analytics_service import AnalyticsService


router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/summary")
def analytics_summary(db: Session = Depends(get_db)):
    data = AnalyticsService.get_summary(db)
    return success_response("Analytics summary fetched successfully", data)


@router.get("/route-comparison")
def route_comparison(db: Session = Depends(get_db)):
    data = AnalyticsService.route_comparison(db)
    return success_response("Route comparison fetched successfully", data)


@router.get("/peak-hours")
def peak_hour_analysis(db: Session = Depends(get_db)):
    data = AnalyticsService.peak_hour_analysis(db)
    return success_response("Peak hour analytics fetched successfully", data)