import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Islamabad Pharmacy",
  description: "Trusted medical store offering medicines online in Islamabad",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-900 text-white`}
      >
        {/* Navbar */}
        <Navbar />

        {/* Main content wrapper */}
        <main className="relative min-h-screen px-6 md:px-16 py-8">
          {/* Optional animated gradient background */}
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-purple-900 via-pink-900 to-indigo-900 opacity-50"></div>
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
