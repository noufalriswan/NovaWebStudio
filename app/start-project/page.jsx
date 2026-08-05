"use client";

import { useState } from "react";
import { FaRocket, FaWhatsapp } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function StartProject() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    websiteType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (loading) return;

    setLoading(true);

    try {
      const res = await fetch("/api/project", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/thank-you");
        return;
      }

      alert(data.message || "Something went wrong");
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      // Only re-enable the button if we stay on this page
      setLoading(false);
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      websiteType: "",
      budget: "",
      timeline: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 py-12 sm:py-16 lg:py-20 text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up" data-aos-duration="600"
        >
          <div className="text-center">

            <FaRocket className="mx-auto text-5xl sm:text-6xl text-cyan-400" />

            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold">
              Start Your Project
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-400">
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
          </div>
        </div>
        <div
          data-aos="fade-up" data-aos-duration="600"
        >
          <form
            onSubmit={handleSubmit}
            className="mt-10 sm:mt-14 rounded-3xl bg-slate-900 p-5 sm:p-8 space-y-5"
          >
            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="rounded-xl bg-slate-800 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="rounded-xl bg-slate-800 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="rounded-xl bg-slate-800 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={form.company}
                onChange={handleChange}
                className="rounded-xl bg-slate-800 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

            <select
              name="websiteType"
              value={form.websiteType}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-800 px-4 py-3 outline-none"
              required
            >
              <option value="">Select Website Type</option>
              <option>Business Website</option>
              <option>E-Commerce Website</option>
              <option>Portfolio Website</option>
              <option>School Website</option>
              <option>Hospital Website</option>
              <option>Restaurant Website</option>
              <option>Custom Web Application</option>
            </select>

            <div className="grid gap-6 md:grid-cols-2">

              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="rounded-xl bg-slate-800 px-4 py-3 outline-none"
              >
                <option value="">Estimated Budget</option>
                <option>Below ₹10,000</option>
                <option>₹10,000 - ₹25,000</option>
                <option>₹25,000 - ₹50,000</option>
                <option>Above ₹50,000</option>
              </select>

              <select
                name="timeline"
                value={form.timeline}
                onChange={handleChange}
                className="rounded-xl bg-slate-800 px-4 py-3 outline-none"
              >
                <option value="">Project Timeline</option>
                <option>1 Week</option>
                <option>2 Weeks</option>
                <option>1 Month</option>
                <option>Flexible</option>
              </select>

            </div>

            <textarea
              rows={5}
              name="message"
              placeholder="Describe your project..."
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-800 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
              required
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-xl py-3 sm:py-4 text-base sm:text-lg font-bold
    ${loading
                  ? "cursor-not-allowed bg-slate-600 text-slate-300"
                  : "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <svg
                    className="h-5 w-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>

                  <span>Submitting...</span>
                </div>
              ) : (
                "Submit Project Request"
              )}
            </button>
            <div className="flex items-center gap-4 py-2">
              <div className="h-px flex-1 bg-slate-700"></div>

              <span className="text-sm text-slate-400 whitespace-nowrap">
                Or contact us via
              </span>

              <div className="h-px flex-1 bg-slate-700"></div>
            </div>
            <a
              href="https://wa.me/916382628624?text=Hello%20NovaWeb%20Studio,%20I%20want%20to%20start%20a%20new%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-500 px-4 py-3 sm:py-4 text-base sm:text-lg font-bold text-white transition hover:bg-green-600"
            >
              <FaWhatsapp className="text-2xl" />
              Contact on WhatsApp
            </a>
          </form>
        </div>
      </div >
    </main >
  );
}