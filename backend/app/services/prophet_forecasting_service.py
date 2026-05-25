import pandas as pd

from prophet import Prophet

from sqlalchemy.orm import Session

from app.models.traffic_record import TrafficRecord


class ProphetForecastingService:

    @staticmethod
    def forecast(
        db: Session,
        route_id: str,
        periods: int = 24
    ):
        records = (
            db.query(TrafficRecord)
            .filter(TrafficRecord.route_id == route_id)
            .order_by(TrafficRecord.timestamp)
            .all()
        )

        if len(records) < 10:
            raise ValueError(
                "Not enough data for Prophet forecasting"
            )

        df = pd.DataFrame([
            {
                "ds": r.timestamp,
                "y": r.vehicle_count,
            }
            for r in records
        ])

        model = Prophet()

        model.fit(df)

        future = model.make_future_dataframe(
            periods=periods,
            freq="h"
        )

        forecast = model.predict(future)

        result = forecast.tail(periods)[
            ["ds", "yhat", "yhat_lower", "yhat_upper"]
        ]

        return result.to_dict(orient="records")