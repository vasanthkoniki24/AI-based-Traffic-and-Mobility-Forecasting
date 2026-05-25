import pandas as pd
import numpy as np
from datetime import timedelta
from sqlalchemy.orm import Session
from sklearn.linear_model import LinearRegression

from app.models.traffic_record import TrafficRecord


class ForecastingService:

    @staticmethod
    def generate_forecast(db: Session, route_id: str, horizon: str = "24h", model_type: str = "regression"):
        records = (
            db.query(TrafficRecord)
            .filter(TrafficRecord.route_id == route_id)
            .order_by(TrafficRecord.timestamp)
            .all()
        )

        if len(records) < 10:
            raise ValueError("Not enough data for forecasting. Minimum 10 records required.")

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
        y_vehicle = df["vehicle_count"]
        y_congestion = df["congestion_level"]

        vehicle_model = LinearRegression()
        congestion_model = LinearRegression()

        vehicle_model.fit(X, y_vehicle)
        congestion_model.fit(X, y_congestion)

        if horizon == "24h":
            periods = 24
            freq = "h"
        elif horizon == "7d":
            periods = 7
            freq = "d"
        else:
            periods = 24
            freq = "h"

        last_timestamp = df["timestamp"].max()
        future_rows = []

        for i in range(1, periods + 1):
            future_time = last_timestamp + (timedelta(hours=i) if freq == "h" else timedelta(days=i))

            future_rows.append({
                "timestamp": future_time,
                "time_index": len(df) + i,
                "hour": future_time.hour,
                "dayofweek": future_time.dayofweek,
            })

        future_df = pd.DataFrame(future_rows)

        X_future = future_df[["time_index", "hour", "dayofweek"]]

        vehicle_preds = vehicle_model.predict(X_future)
        congestion_preds = congestion_model.predict(X_future)

        forecast = []

        for i, row in future_df.iterrows():
            predicted_vehicle = max(float(vehicle_preds[i]), 0)
            predicted_congestion = min(max(float(congestion_preds[i]), 0), 100)

            forecast.append({
                "timestamp": row["timestamp"].isoformat(),
                "predicted_vehicle_count": round(predicted_vehicle, 2),
                "predicted_congestion": round(predicted_congestion, 2),
            })

        return {
            "route_id": route_id,
            "horizon": horizon,
            "model_type": model_type,
            "forecast": forecast,
        }