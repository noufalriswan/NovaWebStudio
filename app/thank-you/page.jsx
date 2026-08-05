"use client";

import Link from "next/link";
import {
  FaCheckCircle,
  FaWhatsapp,
  FaHome,
  FaArrowRight,
} from "react-icons/fa";

export default function ThankYouPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6">

      {/* Background Glow */}

      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-[150px]" />

      <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-500/20 blur-[150px]" />

      {/* Floating Circles */}

      <div className="absolute left-20 top-24 h-5 w-5 animate-bounce rounded-full bg-cyan-400"></div>

      <div className="absolute right-32 top-40 h-4 w-4 animate-pulse rounded-full bg-blue-500"></div>

      <div className="absolute bottom-32 left-1/4 h-6 w-6 animate-ping rounded-full bg-cyan-300"></div>

      <div className="absolute bottom-16 right-1/3 h-5 w-5 animate-bounce rounded-full bg-cyan-500"></div>

      {/* Card */}

      <div
        data-aos="zoom-in"
        className="relative z-10 w-full max-w-3xl rounded-3xl border border-cyan-500/20 bg-white/5 p-12 text-center shadow-2xl backdrop-blur-xl"
      >
        {/* Animated Icon */}

        <div className="flex justify-center">
          <div className="rounded-full bg-green-500/20 p-6">
            <FaCheckCircle className="float-animation text-8xl text-green-400" />
          </div>
        </div>

        <h1 className="mt-8 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 bg-clip-text text-5xl font-extrabold text-transparent">
          Thank You!
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          Your project request has been submitted successfully.
          <br />
          Our team will review your requirements and contact you within
          <span className="font-bold text-cyan-400"> 24 hours.</span>
        </p>

        {/* Information Box */}

        <div className="mt-10 rounded-2xl border border-cyan-500/20 bg-slate-900/60 p-6">

          <h3 className="text-2xl font-bold text-white">
            What happens next?
          </h3>

          <div className="mt-6 space-y-4 text-left text-slate-300">

            <div>✅ We review your project requirements.</div>

            <div>📞 We contact you via phone or email.</div>

            <div>💬 We discuss your goals and features.</div>

            <div>🚀 We begin building your dream website.</div>

          </div>

        </div>

        {/* Buttons */}

        <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

          <Link
            href="/"
            className="flex items-center justify-center gap-3 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition duration-300 hover:scale-105"
          >
            <FaHome />
            Back to Home
          </Link>

          <a
            href="https://wa.me/916382628624?text=Hello%20NovaWeb%20Studio,%20I%20have%20submitted%20my%20project%20request."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-xl border border-green-500 bg-green-500/10 px-8 py-4 font-semibold text-green-400 transition duration-300 hover:scale-105"
          >
            <FaWhatsapp />
            Chat on WhatsApp
          </a>

        </div>

        {/* Footer */}

        <div className="mt-12 border-t border-slate-700 pt-6 text-slate-400">

          Thank you for choosing
          <span className="font-semibold text-cyan-400">
            {" "}NovaWeb Studio
          </span>

          <div className="mt-3 flex items-center justify-center gap-2 text-cyan-400">
            We Build Digital Success
            <FaArrowRight />
          </div>

        </div>

      </div>

    </main>
  );
}