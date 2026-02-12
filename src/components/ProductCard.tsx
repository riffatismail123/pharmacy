'use client';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-gray-900/80 border border-cyan-500 hover:border-cyan-300 rounded-xl p-4 shadow-lg transition duration-300 hover:scale-105">
      
      {/* Replace next/image with plain <img> */}
      <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="text-xl font-bold text-white">{product.name}</h3>
      <p className="text-gray-300 text-sm mt-1">{product.description}</p>
      <p className="text-cyan-400 font-semibold mt-2">${product.price}</p>

      <button className="mt-4 w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg font-medium">
        Add to Cart
      </button>
    </div>
  );
}
