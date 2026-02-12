'use client';

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full py-4 px-6 flex justify-between items-center bg-gray-900 shadow-md fixed top-0 left-0 z-50">
      {/* Brand */}
      <h1 className="text-2xl font-bold text-blue-400">Riffat-Pharma</h1>

      {/* Links */}
      <div className="flex gap-6">
        <Link href="/" className="text-white hover:text-blue-400 transition">Home</Link>
        <Link href="/products" className="text-white hover:text-blue-400 transition">Products</Link>
        <Link href="/cart" className="text-white hover:text-blue-400 transition">Cart</Link>
        <Link href="/admin" className="text-white hover:text-blue-400 transition">Admin</Link>
      </div>
    </nav>
  );
}
