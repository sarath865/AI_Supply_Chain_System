def optimize_inventory(df):
    
    latest_inventory = df["inventory"].iloc[-1]

    latest_sales = df["sales"].mean()

    recommendations = []

    if latest_inventory < latest_sales * 3:
        recommendations.append(
            "Increase reorder quantity by 20%"
        )

    if latest_inventory > latest_sales * 8:
        recommendations.append(
            "Reduce inventory holding levels"
        )

    recommendations.append(
        "Maintain safety stock for next 30 days"
    )

    return recommendations