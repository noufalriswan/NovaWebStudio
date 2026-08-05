import Link from "next/link";
import { FaArrowRight, FaPlay } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-600/20 blur-[140px]" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-center px-6">
        <div className="max-w-3xl">

          <span className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-cyan-400">
            🚀 Premium Web Development Agency
          </span>

          <h1 className="mt-8 text-6xl font-extrabold leading-tight">
            We Build
            <span className="text-cyan-400"> Modern </span>
            Websites That
            <span className="text-cyan-400"> Grow </span>
            Your Business.
          </h1>

          <p className="mt-8 text-lg leading-8 text-slate-400">
            NovaWeb Studio helps startups and businesses create beautiful,
            fast, secure, and SEO-friendly websites using modern technologies
            like Next.js, React, Tailwind CSS, and FastAPI.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              href="/start-project"
              className="hidden md:flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-105 transition"
            >
              Get Started
            </Link>

            <Link
              href="/portfolio"
              className="flex items-center gap-3 rounded-full border border-slate-700 px-8 py-4 transition hover:border-cyan-400"
            >
              <FaPlay />
              View Portfolio
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-10 text-slate-300">
            <div>
              <h2 className="text-4xl font-bold text-cyan-400">50+</h2>
              <p>Projects</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-cyan-400">20+</h2>
              <p>Clients</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-cyan-400">5★</h2>
              <p>Reviews</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}