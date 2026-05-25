from sqlalchemy import Column, Integer, Float, String, DateTime, JSON
from sqlalchemy.sql import func
from app.core.database import Base


class ForecastJob(Base):
    __tablename__ = "forecast_jobs"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String, nullable=False)
    forecast_type = Column(String, nullable=False)  
    horizon = Column(String, nullable=False)

    status = Column(String, default="pending")
    result = Column(JSON, nullable=True)
    error_message = Column(String, nullable=True)

    accuracy = Column(Float, nullable=True)
    model_path = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())