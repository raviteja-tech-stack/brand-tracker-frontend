import React, { useEffect, useState } from "react";
import axios from "axios";
import SentimentPie from "../components/SentimentPie";
import TrendChart from "../components/TrendChart";
import Layout from "../components/Layout";
import { useParams, useNavigate } from "react-router-dom";
import TopicBarChart from "../components/TopicBarChart";
import DashboardSkeleton from "../components/DashboardSkeleton";

// ✅ FIX: Use deployed backend URL from .env
const BASE_URL = import.meta.env.VITE_API_URL;

function Dashboard() {
  const { brandId } = useParams();
  const navigate = useNavigate();

  if (!brandId) {
    return (
      <Layout>
        <div className="p-10 text-gray-900 dark:text-gray-100">
          No brand selected.{" "}
          <button
            onClick={() => navigate("/")}
            className="underline text-blue-600 dark:text-blue-400"
          >
            Back to brands
          </button>
        </div>
      </Layout>
    );
  }

  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [liveMode, setLiveMode] = useState(true);

  const [data, setData] = useState(null);
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    fetchSummary();
  }, []);

  useEffect(() => {
    if (!liveMode) return;

    const interval = setInterval(() => {
      fetchSummary();
    }, 30000); // every 30 seconds

    return () => clearInterval(interval);
  }, [liveMode]);

  async function fetchSummary() {
    console.log("AUTO REFRESH RUNNING");

    try {
      const res = await axios.get(
        `${BASE_URL}/api/analytics/${brandId}/summary`
      );
      const spikes = await axios.get(`${BASE_URL}/api/spikes/${brandId}`);
      const ai = await axios.get(`${BASE_URL}/api/insights/${brandId}`);

      const summary = res.data;
      console.log("Trend from backend:", summary.trend);
      summary.spike = spikes.data.spike;
      summary.spikePercent = spikes.data.spikePercent;

      setData(summary);
      setInsights(ai.data);
      setLastUpdated(Date.now());
    } catch (err) {
      console.error("Error fetching summary:", err);
    }
  }

  async function runSuperRefresh() {
    alert("Running full refresh...");

    await axios.post(`${BASE_URL}/api/super-refresh/${brandId}`, {
      rssUrl: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms",
      siteUrl: "https://timesofindia.indiatimes.com/",
    });

    await fetchSummary();
  }

  if (!data) {
    return (
      <Layout>
        <DashboardSkeleton />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-8 space-y-8 bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
        <h1 className="text-3xl font-bold tracking-tight">
          Brand Mention Dashboard
        </h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setLiveMode(!liveMode)}
            className={`px-4 py-2 rounded shadow ${
              liveMode ? "bg-green-600 text-white" : "bg-gray-500 text-white"
            }`}
          >
            Live Mode: {liveMode ? "ON" : "OFF"}
          </button>

          <p className="text-sm text-gray-600 dark:text-gray-300">
            Last updated: {Math.floor((Date.now() - lastUpdated) / 1000)}s ago
          </p>
        </div>

        {data.spike && (
          <div className="p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg shadow text-lg">
            ⚠ Spike Alert: Mentions increased by {data.spikePercent}% today!
          </div>
        )}

        <button
          onClick={runSuperRefresh}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700"
        >
          Super Refresh 🚀
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
            <p className="text-gray-500 dark:text-gray-300">Total Mentions</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {data.total}
            </p>
          </div>

          <div className="bg-green-100 dark:bg-green-900 p-4 rounded-xl shadow">
            <p className="text-gray-600 dark:text-gray-300">Positive</p>
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">
              {data.sentiment.positive}
            </p>
          </div>

          <div className="bg-red-100 dark:bg-red-900 p-4 rounded-xl shadow">
            <p className="text-gray-600 dark:text-gray-300">Negative</p>
            <p className="text-2xl font-bold text-red-700 dark:text-red-300">
              {data.sentiment.negative}
            </p>
          </div>

          <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-xl shadow">
            <p className="text-gray-600 dark:text-gray-300">Neutral</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              {data.sentiment.neutral}
            </p>
          </div>
        </div>

        {insights && (
          <div className="bg-blue-100 dark:bg-blue-900 border-l-4 border-blue-600 dark:border-blue-400 p-5 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-2">🧠 AI Insights</h2>
            <p className="mb-1">{insights.sentimentInsight}</p>
            <p className="mb-1">{insights.topicInsight}</p>
            <p>{insights.spikeInsight}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sentiment Pie */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow min-h-[350px]">
            <h2 className="text-xl font-semibold mb-3">Sentiment Breakdown</h2>
            <SentimentPie data={data.sentiment} />
          </div>

          {/* Trend Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow min-h-[350px]">
            <h2 className="text-xl font-semibold mb-3">Mentions Trend</h2>
            <TrendChart trend={data.trend} />
          </div>

          {/* Topic Bar Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow min-h-[350px]">
            <h2 className="text-xl font-semibold mb-3">Topic Distribution</h2>
            <TopicBarChart topics={data.topics} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Latest Mentions</h2>

          <div className="space-y-4">
            {data.latest.map((item) => (
              <div
                key={item._id}
                className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <p className="font-semibold">{item.text}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Sentiment: {item.sentiment} •{" "}
                  {new Date(item.createdAt).toLocaleString()}
                </p>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  className="text-blue-600 dark:text-blue-400 underline text-sm"
                >
                  View Source
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
