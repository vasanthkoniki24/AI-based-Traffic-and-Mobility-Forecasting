import os
import pandas as pd
from fastapi import UploadFile
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.traffic_record import TrafficRecord
from app.services.preprocessing_service import PreprocessingService


class UploadService:

    @staticmethod
    async def save_and_process_csv(file: UploadFile, db: Session):
        if not file.filename.endswith(".csv"):
            raise ValueError("Only CSV files are allowed")

        os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

        file_path = os.path.join(settings.UPLOAD_DIR, file.filename)

        with open(file_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)

        df = pd.read_csv(file_path)
        df = PreprocessingService.clean_dataset(df)

        records = []

        for _, row in df.iterrows():
            record = TrafficRecord(
                timestamp=row["timestamp"],
                location_id=str(row["location_id"]),
                route_id=str(row["route_id"]),
                vehicle_count=int(row["vehicle_count"]),
                avg_speed=float(row.get("avg_speed", 0) or 0),
                congestion_level=float(row.get("congestion_level", 0) or 0),
                weather=str(row.get("weather", "")),
                temperature=float(row.get("temperature", 0) or 0),
                rainfall=float(row.get("rainfall", 0) or 0),
                latitude=float(row.get("latitude", 0) or 0),
                longitude=float(row.get("longitude", 0) or 0),
            )
            records.append(record)

        db.bulk_save_objects(records)
        db.commit()

        return {
            "filename": file.filename,
            "rows_inserted": len(records),
            "routes_detected": df["route_id"].nunique(),
        }