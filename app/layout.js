import "./globals.css";
import "aos/dist/aos.css";

import Navbar from "@/components/Navbar";
import AOSProvider from "@/components/AOSProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950">
        <AOSProvider />

        <Navbar />
        {children}
      </body>
    </html>
  );
}