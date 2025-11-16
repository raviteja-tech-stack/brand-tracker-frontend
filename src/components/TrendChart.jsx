import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function TrendChart({ trend }) {
  if (!trend || trend.length === 0) {
    return <p className="text-gray-500">No trend data available.</p>;
  }

  // Limit to last 30 days to prevent overlapping
  const trimmed = trend.slice(-30);

  const data = trimmed.map((item) => ({
    date: item._id,
    count: item.count,
  }));

  return (
    <div style={{ width: "100%", height: "300px" }}>
      {" "}
      {/* FIXED HEIGHT */}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={{ fontSize: 10 }} minTickGap={20} />
          <YAxis domain={["dataMin - 5", "dataMax + 20"]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TrendChart;
