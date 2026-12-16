import "./globals.css";
import "aos/dist/aos.css";
import { Inter } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AOSProvider from "@/components/AOSProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "NovaWeb Studio",
  description:
    "NovaWeb Studio builds fast, modern, SEO-friendly websites for growing businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <AOSProvider />

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
