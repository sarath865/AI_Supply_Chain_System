from fastapi import APIRouter
import pandas as pd
from pathlib import Path

from ml.forecasting import forecast_demand

router = APIRouter()

@router.get("/forecast")
def forecast():

    dataset_path = Path(__file__).parent.parent.parent / "dataset" / "supply_chain.csv"

    df = pd.read_csv(dataset_path)

    result = forecast_demand(df)

    return {
        "status": "success",
        "forecast": result
    }