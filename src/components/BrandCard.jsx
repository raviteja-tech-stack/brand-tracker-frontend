import React from "react";

export default function BrandCard({ brand, onOpen }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold">{brand.name}</h3>
        <p className="text-sm text-gray-500 mt-1">
          {brand.queryTerms && brand.queryTerms.join(", ")}
        </p>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={onOpen}
          className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Open Dashboard
        </button>
      </div>
    </div>
  );
}
