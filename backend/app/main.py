from fastapi import FastAPI

from app.database.database import Base, engine
from app.models.player import *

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

Base.metadata.create_all(bind=engine)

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
import os

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:3000"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        FRONTEND_URL,
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():

    return {

        "message":
        "GamePulse AI Running"
    }