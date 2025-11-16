import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

function SentimentPie({ data }) {
  if (!data) {
    return <p className="text-gray-500">No sentiment data available.</p>;
  }

  const chartData = [
    { name: "Positive", value: data.positive },
    { name: "Negative", value: data.negative },
    { name: "Neutral", value: data.neutral },
  ];

  const COLORS = ["#22c55e", "#ef4444", "#6b7280"];

  return (
    <div style={{ width: "100%", height: "300px" }}>
      {" "}
      {/* FIX: Ensures chart never collapses */}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            dataKey="value"
          >
            {chartData.map((entry, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SentimentPie;
