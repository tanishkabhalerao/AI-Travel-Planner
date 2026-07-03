from fastapi import APIRouter
from app.services.ai_service import get_trips

router = APIRouter()

@router.get("/dashboard")
def dashboard():
    return get_trips()