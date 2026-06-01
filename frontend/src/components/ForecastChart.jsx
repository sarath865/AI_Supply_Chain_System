import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function ForecastChart({ forecast }) {

  const data = forecast.map((value, index) => ({
    day: index + 1,
    demand: value
  }));

  return (
    <LineChart
      width={700}
      height={300}
      data={data}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="demand"
      />
    </LineChart>
  );
}

export default ForecastChart;