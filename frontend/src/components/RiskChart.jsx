import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

function RiskChart({ risk }) {

  const data = [
    {
      name: "Risk Score",
      value: risk === "High Risk" ? 90 : 30
    }
  ];

  return (
    <BarChart
      width={500}
      height={250}
      data={data}
    >
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}

export default RiskChart;