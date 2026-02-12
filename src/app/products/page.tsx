'use client';

import { products } from "@/data/medicines";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen bg-[url('https://images.unsplash.com/photo-1588776814546-536d7c9c1b88?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-12 neon-text">
          Our Medicines
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .neon-text {
          color: #fff;
          text-shadow:
            0 0 5px #0ff,
            0 0 10px #0ff,
            0 0 20px #0ff,
            0 0 40px #0ff;
        }
      `}</style>
    </div>
  );
}
