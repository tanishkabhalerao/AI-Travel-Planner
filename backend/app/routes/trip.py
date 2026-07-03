from app.database import save_trip
from app.services.ai_service import generate_ai_trip
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class TripRequest(BaseModel):
    destination: str
    days: int
    budget: int
    travel_type: str

@router.post("/generate-itinerary")
def generate_itinerary(trip: TripRequest):

    result = generate_ai_trip(
        trip.destination,
        trip.days,
        trip.budget,
        trip.travel_type
    )

    save_trip({
        "destination": trip.destination,
        "days": trip.days,
        "budget": trip.budget,
        "travel_type": trip.travel_type,
        "result": result
    })

    return {
        "result": result
    }