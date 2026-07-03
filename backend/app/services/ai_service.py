import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel("models/gemini-2.0-flash")

trips = []

def save_trip(trip):
    trips.append(trip)

def get_trips():
    return trips
def generate_ai_trip(destination, days, budget, travel_type):

    itinerary = []

    for day in range(1, days + 1):
        itinerary.append({
            "day": day,
            "plan": f"""
Visit top attractions in {destination}.
Travel Type: {travel_type}
Budget: ₹{budget}

Recommended activities for Day {day}.
"""
        })

    return itinerary