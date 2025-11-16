import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function TopicBarChart({ topics }) {
  if (!topics || Object.keys(topics).length === 0) {
    return <p className="text-gray-500">No topic data available.</p>;
  }

  const labels = Object.keys(topics);
  const values = Object.values(topics);

  const data = {
    labels,
    datasets: [
      {
        label: "Topic Count",
        data: values,
        backgroundColor: [
          "#2563eb",
          "#16a34a",
          "#dc2626",
          "#f59e0b",
          "#7c3aed",
        ],
      },
    ],
  };

  return (
    <div className="w-full min-h-[250px]">
      {" "}
      {/* FIX: Chart container height */}
      <Bar data={data} options={{ maintainAspectRatio: false }} />
    </div>
  );
}

export default TopicBarChart;
