'use client';

import { Product } from "@/types/product";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

interface CartItemProps {
  product: Product & { qty: number };
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
}

export default function CartItem({ product, onRemove, onUpdateQty }: CartItemProps) {
  return (
    <div className="flex items-center justify-between bg-gray-800 p-4 rounded-xl shadow-md mb-4">
      {/* Product Image */}
      <div className="w-24 h-24 relative shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover rounded-lg w-full h-full"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 px-4">
        <h3 className="text-white font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-300 text-sm">{product.description}</p>
        <p className="text-blue-400 font-bold mt-1">${product.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQty(product.id, product.qty - 1)}
          disabled={product.qty <= 1}
          className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg"
          aria-label="Decrease quantity"
          title="Decrease quantity"
        >
          <FaMinus />
        </button>

        <span className="px-3">{product.qty}</span>

        <button
          onClick={() => onUpdateQty(product.id, product.qty + 1)}
          className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg"
          aria-label="Increase quantity"
          title="Increase quantity"
        >
          <FaPlus />
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(product.id)}
        className="ml-4 text-red-500 hover:text-red-400 p-2"
        aria-label="Remove item from cart"
        title="Remove item"
      >
        <FaTrash />
      </button>
    </div>
  );
}
