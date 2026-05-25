from celery import Celery
from app.core.config import settings


celery = Celery(
    "trafficmobility",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL,
)

celery.conf.task_routes = {
    "app.tasks.forecast_tasks.*": {"queue": "forecast"},
    "app.tasks.training_tasks.*": {"queue": "training"},
}