from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.forecast import router as forecast_router
from routes.risk import router as risk_router
from routes.anomaly import router as anomaly_router
from routes.optimize import router as optimize_router
from routes.simulation import router as simulation_router

app = FastAPI(
    title="AI Supply Chain Risk Prediction System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(forecast_router)
app.include_router(risk_router)
app.include_router(anomaly_router)
app.include_router(optimize_router)
app.include_router(simulation_router)

@app.get("/")
def home():
    return {
        "message": "AI Supply Chain Risk Prediction System Running"
    }