import Link from "next/link";
import { FaArrowRight, FaRocket } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      {/* Background Glow */}
      <div className="absolute right-0 bottom-12 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl"></div>

      <div
        data-aos="fade-up"  data-aos-duration="600"
      >
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-12 shadow-2xl">

            <div className="text-center">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/20">
                <FaRocket className="text-4xl text-cyan-400" />
              </div>

              <h2 className="text-4xl font-bold text-white md:text-5xl">
                Ready to Build Your Dream Website?
              </h2>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
                Whether you need a business website, e-commerce platform,
                portfolio, or custom web application, NovaWeb Studio is here
                to turn your ideas into reality.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-5">

                <Link
                  href="/start-project"
                  className="hidden md:flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-105 transition"
                >
                  Start Your Project
                  <FaArrowRight />
                </Link>

                <Link
                  href="/portfolio"
                  className="rounded-full border border-slate-700 px-8 py-4 font-semibold text-white transition duration-300 hover:border-cyan-400 hover:text-cyan-400"
                >
                  View Portfolio
                </Link>

              </div>

              {/* Stats */}

              <div className="mt-16 grid gap-8 md:grid-cols-4">

                <div>
                  <h3 className="text-4xl font-bold text-cyan-400">50+</h3>
                  <p className="mt-2 text-slate-400">
                    Projects Completed
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-cyan-400">20+</h3>
                  <p className="mt-2 text-slate-400">
                    Happy Clients
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-cyan-400">5★</h3>
                  <p className="mt-2 text-slate-400">
                    Client Rating
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-cyan-400">24/7</h3>
                  <p className="mt-2 text-slate-400">
                    Support
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}