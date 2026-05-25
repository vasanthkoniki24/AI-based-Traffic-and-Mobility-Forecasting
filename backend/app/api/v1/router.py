from fastapi import APIRouter

from app.api.v1.routes import traffic
from app.api.v1.routes import analytics
from app.api.v1.routes import forecast
from app.api.v1.routes import anomaly
from app.api.v1.routes import optimization
from app.api.v1.routes import simulation
from app.api.v1.routes import alerts
from app.api.v1.routes import tasks
from app.api.v1.routes import ws
from app.api.v1.routes import health
from app.api.v1.routes import geospatial
from app.api.v1.routes import metrics
from app.api.v1.routes import reports

api_router = APIRouter()



# Traffic APIs
api_router.include_router(traffic.router)

# Analytics APIs
api_router.include_router(analytics.router)

# Forecast APIs
api_router.include_router(forecast.router)

# Anomaly Detection APIs
api_router.include_router(anomaly.router)

# Optimization APIs
api_router.include_router(optimization.router)

# Simulation APIs
api_router.include_router(simulation.router)

# Alert APIs
api_router.include_router(alerts.router)

# Task APIs
api_router.include_router(tasks.router)

# WebSocket APIs
api_router.include_router(ws.router)

# Health APIs
api_router.include_router(health.router)

# Geospatial APIs
api_router.include_router(geospatial.router)

# Metrics APIs
api_router.include_router(metrics.router)

# Reports APIs
api_router.include_router(reports.router)