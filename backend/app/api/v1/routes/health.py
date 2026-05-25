from fastapi import APIRouter

from app.core.response import (
    success_response
)


router = APIRouter(
    prefix="/health",
    tags=["Health"]
)


@router.get("/")
def health_check():

    return success_response(
        "Traffic Mobility API is healthy",
        {
            "status": "UP"
        }
    )


@router.get("/live")
def liveness_probe():

    return {
        "status": "alive"
    }


@router.get("/ready")
def readiness_probe():

    return {
        "status": "ready"
    }