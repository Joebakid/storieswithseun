// app/layout.jsx
import "./globals.css";
import Navbar from "@/components/Navbar";
import LightRaysBackground from "@/components/LightRaysBackground";
import { Inter, Playfair_Display } from "next/font/google";

export const metadata = {
  title: "StoriesWithSeun",
  description: "Simple, clean storytelling.",
};

// Load fonts + expose as CSS variables for Tailwind
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="relative bg-gray-200 font-sans">
        <LightRaysBackground />
        <Navbar />
        {/* revealed by Navbar GSAP */}
        <main id="pageContent" className="opacity-0 max-w-5xl mx-auto px-4 py-6 pt-20 sm:pt-6">
          {children}
        </main>
      </body>
    </html>
  );
}
