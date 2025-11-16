import React, { useEffect, useState } from "react";
import axios from "axios";
import BrandCard from "../components/BrandCard";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

// ✅ FIX: Use deployed backend URL, not localhost
const BASE_URL = import.meta.env.VITE_API_URL;

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [name, setName] = useState("");
  const [queryTerms, setQueryTerms] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBrands();
  }, []);

  async function fetchBrands() {
    try {
      const res = await axios.get(`${BASE_URL}/api/brands`);
      setBrands(res.data);
    } catch (err) {
      console.error("Error fetching brands:", err);
    }
  }

  async function createBrand(e) {
    e.preventDefault();
    if (!name) return;
    setLoading(true);

    try {
      const body = {
        name,
        queryTerms: queryTerms
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      await axios.post(`${BASE_URL}/api/brands`, body);

      setName("");
      setQueryTerms("");
      await fetchBrands();
    } catch (err) {
      console.error("Error creating brand:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="min-h-screen p-8 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Brands</h1>

          <form
            onSubmit={createBrand}
            className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Brand name (e.g. Apple)"
              className="p-3 rounded border bg-white dark:bg-gray-800 dark:text-white"
              required
            />

            <input
              value={queryTerms}
              onChange={(e) => setQueryTerms(e.target.value)}
              placeholder="Query terms (comma separated)"
              className="p-3 rounded border bg-white dark:bg-gray-800 dark:text-white"
            />

            <button
              type="submit"
              className="px-4 py-3 bg-blue-600 text-white rounded"
              disabled={loading}
            >
              {loading ? "Creating..." : "Add Brand"}
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {brands.length === 0 ? (
              <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
                No brands yet — add one above.
              </div>
            ) : (
              brands.map((b) => (
                <div key={b._id}>
                  <BrandCard
                    brand={b}
                    onOpen={() => navigate(`/brand/${b._id}`)}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
