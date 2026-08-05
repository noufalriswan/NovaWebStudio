import Link from "next/link";
import { FaPlay } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-600/20 blur-[140px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">

          {/* Badge */}
          <span className="mt-8 inline-flex rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-400 sm:mt-10 sm:text-sm lg:mt-12">
            🚀 Premium Web Development Agency
          </span>

          {/* Heading */}
          <h1 className="mt-6 font-extrabold leading-tight tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            We Build{" "}
            <span className="text-cyan-400">Modern</span>{" "}
            Websites That{" "}
            <span className="text-cyan-400">Grow</span>{" "}
            Your Business.
          </h1>

          {/* Paragraph */}
          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base md:text-lg">
            NovaWeb Studio helps startups and businesses create beautiful,
            fast, secure, and SEO-friendly websites using modern technologies
            like Next.js, React, Tailwind CSS, and FastAPI.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/start-project"
              className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-center font-semibold transition hover:scale-105"
            >
              Get Started
            </Link>

            <Link
              href="/portfolio"
              className="flex items-center justify-center gap-3 rounded-full border border-slate-700 px-8 py-4 transition hover:border-cyan-400"
            >
              <FaPlay />
              View Portfolio
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-10">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-400">
                50+
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Projects
              </p>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-400">
                20+
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Clients
              </p>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-400">
                5★
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Reviews
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}