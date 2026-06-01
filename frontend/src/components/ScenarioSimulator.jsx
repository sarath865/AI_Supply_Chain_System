import { useState } from "react";
import axios from "axios";

function ScenarioSimulator() {
  const [result, setResult] = useState(null);

  const runSimulation = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/simulate"
    );

    setResult(res.data);
  };

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "30px",
      }}
    >
      <h2>Scenario Simulator</h2>

      <button
        onClick={runSimulation}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Run Simulation
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p>
            Revenue Impact:
            ₹{result.revenue_impact}
          </p>

          <p>
            Shortage Risk:
            {result.shortage_risk}%
          </p>

          <p>
            Delivery Delay:
            {result.delivery_delay_days} days
          </p>
        </div>
      )}
    </div>
  );
}

export default ScenarioSimulator;