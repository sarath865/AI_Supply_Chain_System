import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function SupplierChart() {

  const data = [
    { supplier: "Supplier A", score: 95 },
    { supplier: "Supplier B", score: 82 },
    { supplier: "Supplier C", score: 76 },
    { supplier: "Supplier D", score: 91 }
  ];

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px"
      }}
    >
      <h2>Supplier Performance</h2>

      <BarChart
        width={700}
        height={300}
        data={data}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="supplier" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="score" />
      </BarChart>
    </div>
  );
}

export default SupplierChart;