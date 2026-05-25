from celery_worker import celery

from app.core.database import SessionLocal

from app.services.model_training_service import (
    ModelTrainingService
)


@celery.task
def train_route_model_task(route_id: str):

    db = SessionLocal()

    try:
        result = (
            ModelTrainingService
            .train_route_model(
                db,
                route_id
            )
        )

        return result

    finally:
        db.close()