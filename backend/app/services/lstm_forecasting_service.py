import numpy as np
import pandas as pd

from sqlalchemy.orm import Session

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import (
    Dense,
    LSTM
)

from sklearn.preprocessing import MinMaxScaler

from app.models.traffic_record import (
    TrafficRecord
)


class LSTMForecastingService:

    @staticmethod
    def forecast(
        db: Session,
        route_id: str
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

        if len(records) < 50:
            raise ValueError(
                "Minimum 50 records required for LSTM"
            )

        data = np.array([
            r.vehicle_count
            for r in records
        ]).reshape(-1, 1)

        scaler = MinMaxScaler()

        scaled = scaler.fit_transform(data)

        X = []
        y = []

        sequence_length = 5

        for i in range(
            sequence_length,
            len(scaled)
        ):
            X.append(
                scaled[
                    i-sequence_length:i,
                    0
                ]
            )

            y.append(scaled[i, 0])

        X = np.array(X)
        y = np.array(y)

        X = X.reshape(
            (X.shape[0], X.shape[1], 1)
        )

        model = Sequential()

        model.add(
            LSTM(
                50,
                return_sequences=False,
                input_shape=(X.shape[1], 1)
            )
        )

        model.add(Dense(1))

        model.compile(
            optimizer="adam",
            loss="mse"
        )

        model.fit(
            X,
            y,
            epochs=5,
            batch_size=8,
            verbose=0
        )

        last_sequence = scaled[
            -sequence_length:
        ]

        current_batch = last_sequence.reshape(
            (1, sequence_length, 1)
        )

        predictions = []

        for _ in range(24):

            pred = model.predict(
                current_batch,
                verbose=0
            )[0]

            predictions.append(pred[0])

            current_batch = np.append(
                current_batch[:, 1:, :],
                [[pred]],
                axis=1
            )

        predictions = scaler.inverse_transform(
            np.array(predictions).reshape(-1, 1)
        )

        return predictions.flatten().tolist()