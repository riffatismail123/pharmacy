'use client';

import { useState } from "react";
import { products as initialProducts } from "@/data/medicines";

export default function AdminPage() {
  const [products, setProducts] = useState(initialProducts);

  const removeProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-16 px-6">
      <h2 className="text-4xl font-bold mb-8">Admin Dashboard</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-gray-800 p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
            <p className="mb-2">{p.description}</p>
            <p className="font-bold mb-4">${p.price}</p>
            <button
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
              onClick={() => removeProduct(p.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
