from fastapi import APIRouter
import pandas as pd
from pathlib import Path

from ml.optimization_engine import optimize_inventory


router = APIRouter()

@router.get("/optimize")
def optimize():

    dataset_path = Path(__file__).parent.parent.parent / "dataset" / "supply_chain.csv"

    df = pd.read_csv(dataset_path)

    result = optimize_inventory(df)

    return {
        "recommendations": result
    }