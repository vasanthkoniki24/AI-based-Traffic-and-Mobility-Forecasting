import pandas as pd

from statsmodels.tsa.arima.model import ARIMA

from sqlalchemy.orm import Session

from app.models.traffic_record import TrafficRecord


class ARIMAForecastingService:

    @staticmethod
    def forecast(
        db: Session,
        route_id: str,
        periods: int = 24
    ):

        records = (
            db.query(TrafficRecord)
            .filter(
                TrafficRecord.route_id == route_id
            )
            .order_by(
                TrafficRecord.timestamp
            )
            .all()
        )

        if len(records) < 20:
            raise ValueError(
                "Minimum 20 records required for ARIMA"
            )

        series = pd.Series([
            r.vehicle_count
            for r in records
        ])

        model = ARIMA(
            series,
            order=(2, 1, 2)
        )

        fitted_model = model.fit()

        forecast = fitted_model.forecast(
            steps=periods
        )

        return forecast.tolist()