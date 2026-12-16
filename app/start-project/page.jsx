"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { Container, SectionHeader } from "@/components/ui";

const inputClass =
  "w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-700">
        {label}
      </span>
      {children}
    </label>
  );
}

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
    <main>
      <Container narrow className="py-24 sm:py-32">
        <SectionHeader
          as="h1"
          eyebrow="Start a project"
          title="Tell us about your project"
          text="Fill in the form and we'll get back to you within 24 hours."
        />

        <form onSubmit={handleSubmit} className="mt-14 space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full name *">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Email address *">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Phone number">
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </Field>

            <Field label="Company name">
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Website type *">
            <select
              name="websiteType"
              value={form.websiteType}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select website type</option>
              <option>Business Website</option>
              <option>E-Commerce Website</option>
              <option>Portfolio Website</option>
              <option>School Website</option>
              <option>Hospital Website</option>
              <option>Restaurant Website</option>
              <option>Custom Web Application</option>
            </select>
          </Field>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Estimated budget">
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select budget</option>
                <option>Below ₹10,000</option>
                <option>₹10,000 - ₹25,000</option>
                <option>₹25,000 - ₹50,000</option>
                <option>Above ₹50,000</option>
              </select>
            </Field>

            <Field label="Project timeline">
              <select
                name="timeline"
                value={form.timeline}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select timeline</option>
                <option>1 Week</option>
                <option>2 Weeks</option>
                <option>1 Month</option>
                <option>Flexible</option>
              </select>
            </Field>
          </div>

          <Field label="Project details *">
            <textarea
              rows={5}
              name="message"
              placeholder="Describe your project..."
              value={form.message}
              onChange={handleChange}
              className={inputClass}
              required
            ></textarea>
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-neutral-900 py-4 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-400"
          >
            {loading && (
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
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
            )}
            {loading ? "Submitting..." : "Submit project request"}
          </button>

          <div className="flex items-center gap-4 py-2">
            <div className="h-px flex-1 bg-neutral-200"></div>
            <span className="whitespace-nowrap text-sm text-neutral-400">
              or contact us via
            </span>
            <div className="h-px flex-1 bg-neutral-200"></div>
          </div>

          <a
            href="https://wa.me/916382628624?text=Hello%20NovaWeb%20Studio,%20I%20want%20to%20start%20a%20new%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-3 rounded-full border border-neutral-300 py-4 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
          >
            <FaWhatsapp className="text-lg text-green-600" />
            WhatsApp
          </a>
        </form>
      </Container>
    </main>
  );
}
