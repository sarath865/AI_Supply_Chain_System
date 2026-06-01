from fastapi import APIRouter
import pandas as pd
from pathlib import Path

from ml.risk_prediction import predict_risk

router = APIRouter()

@router.get("/risk")
def risk():

    dataset_path = Path(__file__).parent.parent.parent / "dataset" / "supply_chain.csv"

    df = pd.read_csv(dataset_path)

    result = predict_risk(df)

    return {
        "risk": result
    }