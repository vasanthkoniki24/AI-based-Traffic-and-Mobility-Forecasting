import pandas as pd
import numpy as np

from sqlalchemy.orm import Session
from sklearn.linear_model import LinearRegression

from app.models.traffic_record import TrafficRecord
from app.utils.model_loader import ModelLoader
from app.utils.metrics import Metrics


class ModelTrainingService:

    @staticmethod
    def train_route_model(
        db: Session,
        route_id: str
    ):
        records = (
            db.query(TrafficRecord)
            .filter(TrafficRecord.route_id == route_id)
            .order_by(TrafficRecord.timestamp)
            .all()
        )

        if len(records) < 10:
            raise ValueError(
                "Minimum 10 records required for training"
            )

        df = pd.DataFrame([
            {
                "timestamp": r.timestamp,
                "vehicle_count": r.vehicle_count,
                "congestion_level": r.congestion_level or 0,
            }
            for r in records
        ])

        df["hour"] = df["timestamp"].dt.hour
        df["dayofweek"] = df["timestamp"].dt.dayofweek
        df["time_index"] = np.arange(len(df))

        X = df[["time_index", "hour", "dayofweek"]]

        y = df["vehicle_count"]

        model = LinearRegression()

        model.fit(X, y)

        predictions = model.predict(X)

        metrics = Metrics.calculate(y, predictions)

        model_name = f"{route_id}_vehicle_forecast"

        path = ModelLoader.save_model(
            model,
            model_name
        )

        return {
            "route_id": route_id,
            "model_name": model_name,
            "model_path": path,
            "training_records": len(df),
            "metrics": metrics,
        }