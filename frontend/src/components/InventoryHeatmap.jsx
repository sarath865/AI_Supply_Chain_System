function InventoryHeatmap() {

  const warehouses = [
    { name: "Warehouse A", stock: 800 },
    { name: "Warehouse B", stock: 400 },
    { name: "Warehouse C", stock: 150 },
    { name: "Warehouse D", stock: 650 }
  ];

  const getColor = (stock) => {
    if (stock > 700) return "#16a34a";
    if (stock > 300) return "#eab308";
    return "#dc2626";
  };

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px"
      }}
    >
      <h2>Inventory Heatmap</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        {warehouses.map((w) => (
          <div
            key={w.name}
            style={{
              background: getColor(w.stock),
              padding: "25px",
              borderRadius: "10px",
              width: "180px",
              textAlign: "center",
              color: "white"
            }}
          >
            <h3>{w.name}</h3>
            <p>{w.stock} Units</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InventoryHeatmap;