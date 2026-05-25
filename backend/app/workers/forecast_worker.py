from sqlalchemy.orm import Session

from app.services.model_training_service import (
    ModelTrainingService
)

from app.services.alert_service import AlertService


class ForecastWorker:

    @staticmethod
    def train_model_background(
        db: Session,
        route_id: str
    ):
        result = ModelTrainingService.train_route_model(
            db,
            route_id
        )

        metrics = result["metrics"]

        if metrics["R2_SCORE"] < 0.5:
            AlertService.create_alert(
                db=db,
                route_id=route_id,
                alert_type="MODEL_ACCURACY",
                severity="MEDIUM",
                message="Forecast model accuracy is low",
                confidence=metrics["R2_SCORE"],
            )

        return result