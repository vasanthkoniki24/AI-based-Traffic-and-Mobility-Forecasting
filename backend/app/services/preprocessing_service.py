import pandas as pd


REQUIRED_COLUMNS = [
    "timestamp",
    "location_id",
    "route_id",
    "vehicle_count",
]


class PreprocessingService:

    @staticmethod
    def validate_columns(df: pd.DataFrame):
        missing = [col for col in REQUIRED_COLUMNS if col not in df.columns]
        if missing:
            raise ValueError(f"Missing required columns: {missing}")

    @staticmethod
    def clean_dataset(df: pd.DataFrame) -> pd.DataFrame:
        PreprocessingService.validate_columns(df)

        df = df.copy()

        df["timestamp"] = pd.to_datetime(df["timestamp"], errors="coerce")
        df = df.dropna(subset=["timestamp"])

        df["vehicle_count"] = pd.to_numeric(df["vehicle_count"], errors="coerce")
        df = df.dropna(subset=["vehicle_count"])

        df["vehicle_count"] = df["vehicle_count"].astype(int)

        if "avg_speed" in df.columns:
            df["avg_speed"] = pd.to_numeric(df["avg_speed"], errors="coerce").fillna(0)

        if "congestion_level" in df.columns:
            df["congestion_level"] = pd.to_numeric(df["congestion_level"], errors="coerce").fillna(0)

        if "temperature" in df.columns:
            df["temperature"] = pd.to_numeric(df["temperature"], errors="coerce").fillna(0)

        if "rainfall" in df.columns:
            df["rainfall"] = pd.to_numeric(df["rainfall"], errors="coerce").fillna(0)

        df = df.sort_values("timestamp")

        return df