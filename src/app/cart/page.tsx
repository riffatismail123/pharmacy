'use client';

import { useState } from "react";
import { products } from "@/data/medicines";

export default function CartPage() {
  const [cart, setCart] = useState(products);

  return (
    <div className="min-h-screen bg-gray-900 py-16 px-6 text-white">
      <h2 className="text-4xl font-bold mb-8">Your Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center mb-4 p-4 bg-gray-800 rounded-lg">
          <span>{item.name}</span>
          <span>${item.price}</span>
        </div>
      ))}
      <p className="mt-8 text-xl font-bold">Total: ${cart.reduce((sum, item) => sum + item.price, 0)}</p>
    </div>
  );
}
