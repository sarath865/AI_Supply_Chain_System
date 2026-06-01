from fastapi import APIRouter
from ml.scenario_simulation import simulate_scenario

router = APIRouter()

@router.get("/simulate")
def simulate():

    result = simulate_scenario(
        inventory=400,
        demand_increase=25,
        supplier_delay=10
    )

    return result