"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaCode,
  FaHome,
  FaLayerGroup,
  FaBriefcase,
  FaPhoneAlt,
  FaUser,
} from "react-icons/fa";

export default function Navbar() {
  const pathname = usePathname();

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
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex items-center justify-center rounded-xl logo">
            <img src="./logo.png" alt="" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              NovaWeb
            </h1>

            <p className="-mt-1 text-xs tracking-[3px] text-cyan-400">
              STUDIO
            </p>
          </div>
        </Link>

        {/* Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-2 rounded-full px-4 py-2 transition duration-300 ${pathname === link.href
                ? "bg-cyan-500 text-slate-950"
                : "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
                }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Button */}
        <Link
          href="/start-project"
          className="hidden md:flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-105 transition"
        >
          Get Started
        </Link>

      </div>
    </header>
  );
}