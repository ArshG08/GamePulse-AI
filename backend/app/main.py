from fastapi import FastAPI

from app.api.health import router as health_router

from app.ml import model_loader

from app.api.churn import (
    router as churn_router
)
from app.api.intelligence import (
    router as intelligence_router
)
from app.api.analytics import (
    router as analytics_router
)
from app.api.predictions import (
    router as predictions_router
)
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(

    title="GamePulse AI",

    version="1.0.0"
)

app.include_router(
    health_router
)

app.include_router(
    churn_router
)
app.include_router(
    intelligence_router
)
app.include_router(
    analytics_router
)
app.include_router(
    predictions_router
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def root():

    return {

        "message":
        "GamePulse AI Running"
    }