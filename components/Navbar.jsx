"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FaCode,
  FaHome,
  FaLayerGroup,
  FaBriefcase,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    {
      name: "Home",
      href: "/",
      icon: <FaHome />,
    },
    {
      name: "Services",
      href: "/services",
      icon: <FaLayerGroup />,
    },
    {
      name: "Portfolio",
      href: "/portfolio",
      icon: <FaBriefcase />,
    },
    {
      name: "About",
      href: "/about",
      icon: <FaCode />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="NovaWeb Studio"
            className="h-10 w-auto sm:h-12 logo"
          />

          <div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
              NovaWeb
            </h1>

            <p className="-mt-1 text-[10px] sm:text-xs tracking-[3px] text-cyan-400">
              STUDIO
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-3">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-2 rounded-full px-5 py-2 transition-all duration-300 ${
                pathname === link.href
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Button */}
        <Link
          href="/start-project"
          className="hidden lg:flex items-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-105"
        >
          Get Started
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden rounded-lg p-2 text-white hover:bg-slate-800 transition"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden bg-slate-950 border-t border-slate-800 transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-5 py-4">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 mb-2 transition ${
                pathname === link.href
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

          <Link
            href="/start-project"
            onClick={() => setMenuOpen(false)}
            className="mt-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-center font-semibold text-white transition hover:scale-105"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}