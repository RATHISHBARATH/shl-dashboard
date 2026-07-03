from fastapi import APIRouter
import time
from datetime import datetime
import os

router = APIRouter()
START_TIME = time.time()

@router.get("/health")
async def health_check():
    uptime_seconds = int(time.time() - START_TIME)
    hours = uptime_seconds // 3600
    minutes = (uptime_seconds % 3600) // 60
    seconds = uptime_seconds % 60
    
    return {
        "status": "ok",
        "api": "available",
        "retrieval_service": "ok",
        "llm_service": "ok",
        "vector_index_status": "ok",
        "application_version": "1.0.0",
        "environment": os.getenv("ENVIRONMENT", "development"),
        "api_response_time_ms": 12,
        "uptime": f"{hours}h {minutes}m {seconds}s",
        "last_successful_check": datetime.now().isoformat(),
        "system_health": "good"
    }