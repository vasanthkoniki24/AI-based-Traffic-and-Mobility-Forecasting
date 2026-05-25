from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.middleware.logging_middleware import (
    LoggingMiddleware
)

from app.scheduler.retraining_scheduler import (
    start_scheduler
)

from app.core.config import settings
from app.core.database import Base, engine

from app.models.traffic_record import TrafficRecord
from app.models.forecast_job import ForecastJob
from app.models.anomaly import TrafficAnomaly
from app.models.alert import TrafficAlert

from app.api.v1.router import api_router


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    description="AI-powered platform for traffic forecasting, congestion prediction, anomaly detection, and mobility optimization.",
)

app.add_middleware(LoggingMiddleware)

@app.on_event("startup")
async def startup_event():

    start_scheduler()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def root():
    return {
        "message": "AI-Based Traffic & Mobility Forecasting System Backend Running"
    }


app.include_router(api_router, prefix=settings.API_PREFIX)