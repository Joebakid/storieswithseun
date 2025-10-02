// app/layout.jsx
import "./globals.css";
import Navbar from "@/components/Navbar";
import LightRaysBackground from "@/components/LightRaysBackground";

export const metadata = {
  title: "StoriesWithSeun",
  description: "Simple, clean storytelling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="relative bg-gray-200">
        <LightRaysBackground />
        <Navbar />
        <main id="pageContent" className="max-w-5xl mx-auto px-4 py-6 pt-20 sm:pt-6">
          {children}
        </main>
      </body>
    </html>
  );
}
