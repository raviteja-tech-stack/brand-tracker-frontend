import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

// ✅ FIX: Use deployed backend URL from .env
const BASE_URL = import.meta.env.VITE_API_URL;

// FIXED BRANDS (static comparison IDs)
const BRAND_A = "6918b66d4da7bc518517b486"; // Apple
const BRAND_B = "6918b5fd4da7bc518517b3ba"; // Micromax

function Compare() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchComparison() {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/compare/${BRAND_A}/${BRAND_B}`
      );
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Comparison API error:", err);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchComparison();
  }, []);

  if (loading || !data) {
    return (
      <Layout>
        <div className="p-10 text-xl animate-pulse text-gray-900 dark:text-gray-100">
          Loading comparison...
        </div>
      </Layout>
    );
  }

  const a = data.brandA;
  const b = data.brandB;

  return (
    <Layout>
      <div className="p-8 bg-gray-100 dark:bg-gray-900 min-h-screen space-y-8 text-gray-900 dark:text-gray-100">
        <h1 className="text-3xl font-bold">Brand Comparison</h1>

        {/* AI Summary */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-2">AI Summary</h2>
          <p className="text-gray-700 dark:text-gray-300">
            {data.comparison.text}
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Brand A */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold">Brand A</h2>
            <p className="text-gray-600 dark:text-gray-300">Total: {a.total}</p>
            <p>Positive: {a.sentiment.positive}</p>
            <p>Negative: {a.sentiment.negative}</p>
            <p>Neutral: {a.sentiment.neutral}</p>
            <h3 className="font-semibold mt-3">
              Top Topic: {data.comparison.topTopicA}
            </h3>
          </div>

          {/* Brand B */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold">Brand B</h2>
            <p className="text-gray-600 dark:text-gray-300">Total: {b.total}</p>
            <p>Positive: {b.sentiment.positive}</p>
            <p>Negative: {b.sentiment.negative}</p>
            <p>Neutral: {b.sentiment.neutral}</p>
            <h3 className="font-semibold mt-3">
              Top Topic: {data.comparison.topTopicB}
            </h3>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Compare;
