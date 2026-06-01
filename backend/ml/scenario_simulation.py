def simulate_scenario(
    inventory,
    demand_increase,
    supplier_delay
):

    revenue_impact = demand_increase * 500

    shortage_risk = min(
        100,
        (demand_increase * 2) + supplier_delay
    )

    delivery_delay = supplier_delay * 1.5

    return {
        "revenue_impact": revenue_impact,
        "shortage_risk": shortage_risk,
        "delivery_delay_days": delivery_delay
    }