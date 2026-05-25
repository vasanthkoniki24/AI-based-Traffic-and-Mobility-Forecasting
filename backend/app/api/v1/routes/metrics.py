from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.core.database import get_db

from app.core.response import (
    success_response
)



from app.models.forecast_job import (
    ForecastJob
)


router = APIRouter(
    prefix="/metrics",
    tags=["Forecast Metrics"]
)


@router.get("/forecast-accuracy")
def forecast_accuracy(
    db: Session = Depends(get_db)
):

    jobs = db.query(
        ForecastJob
    ).all()

    result = []

    for job in jobs:

        result.append({
            "route_id": job.route_id,
            "accuracy": job.accuracy,
            "model_type": job.model_type,
            "created_at": job.created_at,
        })

    return success_response(
        "Forecast metrics fetched successfully",
        result
    )