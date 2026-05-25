from apscheduler.schedulers.background import (
    BackgroundScheduler
)

from app.core.database import SessionLocal

from app.services.model_training_service import (
    ModelTrainingService
)

from app.models.traffic_record import (
    TrafficRecord
)


scheduler = BackgroundScheduler()


def retrain_all_models():

    db = SessionLocal()

    try:

        routes = (
            db.query(
                TrafficRecord.route_id
            )
            .distinct()
            .all()
        )

        for route in routes:

            try:

                ModelTrainingService.train_route_model(
                    db,
                    route.route_id
                )

                print(
                    f"Retrained: {route.route_id}"
                )

            except Exception as e:

                print(
                    f"Training failed: {e}"
                )

    finally:
        db.close()


scheduler.add_job(
    retrain_all_models,
    "interval",
    hours=24
)


def start_scheduler():
    scheduler.start()