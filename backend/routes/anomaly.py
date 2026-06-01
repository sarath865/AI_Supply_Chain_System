from fastapi import APIRouter
import pandas as pd
from pathlib import Path

from ml.anomaly_detection import detect_anomalies

router = APIRouter()

@router.get("/anomaly")
def anomaly():

    dataset_path = Path(__file__).parent.parent.parent / "dataset" / "supply_chain.csv"

    df = pd.read_csv(dataset_path)

    result = detect_anomalies(df)

    return {
        "anomalies": result
    }