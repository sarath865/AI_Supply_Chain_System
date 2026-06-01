import { useEffect, useState } from "react";
import axios from "axios";

import ForecastChart from "../components/ForecastChart";
import RiskChart from "../components/RiskChart";
import FileUpload from "../components/FileUpload";
import ScenarioSimulator from "../components/ScenarioSimulator";
import InventoryHeatmap from "../components/InventoryHeatmap";
import SupplierChart from "../components/SupplierChart";

function Dashboard() {
  const [forecast, setForecast] = useState([]);
  const [risk, setRisk] = useState("");
  const [anomalies, setAnomalies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/forecast")
      .then((res) => setForecast(res.data.forecast))
      .catch((err) => console.log(err));

    axios
      .get("http://127.0.0.1:8000/risk")
      .then((res) => setRisk(res.data.risk))
      .catch((err) => console.log(err));

    axios
      .get("http://127.0.0.1:8000/anomaly")
      .then((res) => setAnomalies(res.data.anomalies))
      .catch((err) => console.log(err));

    axios
      .get("http://127.0.0.1:8000/optimize")
      .then((res) => setRecommendations(res.data.recommendations))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "60px",
        }}
      >
        AI Supply Chain Dashboard
      </h1>

      {/* Dataset Upload */}

      <FileUpload />

      {/* Summary Cards */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "30px",
            borderRadius: "12px",
            minWidth: "250px",
            textAlign: "center",
          }}
        >
          <h3>Forecast Demand</h3>
          <h1>
            {forecast.length > 0
              ? forecast[0].toFixed(2)
              : "-"}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "30px",
            borderRadius: "12px",
            minWidth: "250px",
            textAlign: "center",
          }}
        >
          <h3>Risk Level</h3>
          <h1>{risk}</h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "30px",
            borderRadius: "12px",
            minWidth: "250px",
            textAlign: "center",
          }}
        >
          <h3>Anomalies Found</h3>
          <h1>{anomalies.length}</h1>
        </div>
      </div>

      {/* Forecast Section */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>Demand Forecast Analytics</h2>

        {forecast.length > 0 ? (
          <ForecastChart forecast={forecast} />
        ) : (
          <p>Loading forecast...</p>
        )}
      </div>

      {/* Risk Section */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>Supply Chain Risk Analysis</h2>

        <h3>{risk}</h3>

        <RiskChart risk={risk} />
      </div>

      {/* Inventory Heatmap */}

      <InventoryHeatmap />

      {/* Supplier Performance */}

      <SupplierChart />

      {/* Anomaly Section */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>Detected Operational Anomalies</h2>

        <table
          style={{
            width: "100%",
            textAlign: "center",
          }}
        >
          <thead>
            <tr>
              <th>Date</th>
              <th>Sales</th>
              <th>Inventory</th>
            </tr>
          </thead>

          <tbody>
            {anomalies.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.sales}</td>
                <td>{item.inventory}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recommendations */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>Inventory Optimization Recommendations</h2>

        <ul>
          {recommendations.map((item, index) => (
            <li
              key={index}
              style={{
                marginBottom: "10px",
                fontSize: "18px",
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Scenario Simulator */}

      <ScenarioSimulator />
    </div>
  );
}

export default Dashboard;