from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from app.routes.auth import router
from app.routes.trip import router as trip_router
from app.routes.dashboard import router as dashboard_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(trip_router)
app.include_router(dashboard_router)

@app.get("/")
def home():
    return {
        "message": "AI Travel Planner Backend Running"
    }