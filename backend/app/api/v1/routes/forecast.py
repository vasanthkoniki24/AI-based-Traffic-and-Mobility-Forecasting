from fastapi import APIRouter
from app.core.response import success_response

from app.tasks.training_tasks import (
    train_route_model_task
)

from app.tasks.forecast_tasks import (
    prophet_forecast_task
)


router = APIRouter(
    prefix="/forecast",
    tags=["Forecasting"]
)


@router.post("/train/{route_id}")
def train_model(route_id: str):

    task = train_route_model_task.delay(
        route_id
    )

    return success_response(
        "Training task submitted",
        {
            "task_id": task.id,
            "status": "queued"
        }
    )


@router.post("/prophet/{route_id}")
def prophet_forecast(
    route_id: str,
    periods: int = 24
):

    task = prophet_forecast_task.delay(
        route_id,
        periods
    )

    return success_response(
        "Forecast task submitted",
        {
            "task_id": task.id,
            "status": "queued"
        }
    )