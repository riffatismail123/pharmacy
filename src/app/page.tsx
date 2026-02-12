'use client';

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/wallp.jpg"   // local image in public folder
          alt="Medical Background"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <h1 className="text-5xl md:text-7xl font-extrabold mb-4 neon-text text-center">
         Islamabad Pharmacy
      </h1>

      <p className="text-lg text-gray-300 mb-10 text-center max-w-xl">
        Trusted medical store offering essential medicines at your doorstep in Islamabad.
      </p>

      <div className="flex gap-6">
        <Link href="/products">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-lg font-semibold transition">
            Shop Medicines
          </button>
        </Link>

        <Link href="/admin">
          <button className="px-8 py-3 border border-blue-500 hover:bg-blue-500/20 rounded-xl text-lg transition">
            Admin Panel
          </button>
        </Link>
      </div>

      {/* Neon text animation */}
      <style jsx>{`
        .neon-text {
          background: linear-gradient(90deg, #00f, #0ff, #0af, #00f);
          background-size: 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: neonMove 4s linear infinite;
        }

        @keyframes neonMove {
          0% { background-position: 0%; }
          100% { background-position: 300%; }
        }
      `}</style>
    </div>
  );
}
