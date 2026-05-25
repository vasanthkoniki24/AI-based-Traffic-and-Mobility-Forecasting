from fastapi import (
    APIRouter,
    Depends
)

from celery.result import AsyncResult

from celery_worker import celery

from app.core.response import (
    success_response
)



router = APIRouter(
    prefix="/tasks",
    tags=["Background Tasks"]
)


@router.get("/{task_id}")
def get_task_status(
    task_id: str
):

    task = AsyncResult(
        task_id,
        app=celery
    )

    return success_response(
        "Task status fetched successfully",
        {
            "task_id": task_id,
            "status": task.status,
            "result": str(task.result)
        }
    )


@router.get("/active/list")
def active_tasks(
):

    inspector = celery.control.inspect()

    active = inspector.active()

    return success_response(
        "Active tasks fetched successfully",
        active
    )


@router.get("/history/list")
def task_history(
):

    return success_response(
        "Task history feature enabled",
        {
            "message":
            "Integrate database task tracking here"
        }
    )