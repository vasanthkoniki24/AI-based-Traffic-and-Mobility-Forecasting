from celery_worker import celery

from app.core.database import SessionLocal

from app.services.prophet_forecasting_service import (
    ProphetForecastingService
)


@celery.task
def prophet_forecast_task(
    route_id: str,
    periods: int
):
    db = SessionLocal()

    try:
        result = (
            ProphetForecastingService
            .forecast(
                db,
                route_id,
                periods
            )
        )

        return result

    finally:
        db.close()