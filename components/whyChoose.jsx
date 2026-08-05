import {
  FaRocket,
  FaShieldAlt,
  FaClock,
  FaHeadset,
  FaLaptopCode,
  FaChartLine,
} from "react-icons/fa";

export default function WhyChoose() {
  const reasons = [
    {
      icon: <FaRocket className="text-5xl text-cyan-400" />,
      title: "Fast Delivery",
      description:
        "We deliver high-quality websites on time without compromising performance or design.",
    },
    {
      icon: <FaLaptopCode className="text-5xl text-cyan-400" />,
      title: "Modern Technologies",
      description:
        "We use Next.js, React, Tailwind CSS, FastAPI, and MongoDB to build scalable applications.",
    },
    {
      icon: <FaShieldAlt className="text-5xl text-cyan-400" />,
      title: "Secure & Reliable",
      description:
        "Security best practices are applied to protect your data and keep your website safe.",
    },
    {
      icon: <FaChartLine className="text-5xl text-cyan-400" />,
      title: "SEO Optimized",
      description:
        "Your website is built with SEO-friendly practices to improve visibility on search engines.",
    },
    {
      icon: <FaHeadset className="text-5xl text-cyan-400" />,
      title: "Dedicated Support",
      description:
        "We're available to help after launch with updates, maintenance, and technical support.",
    },
    {
      icon: <FaClock className="text-5xl text-cyan-400" />,
      title: "Long-Term Partnership",
      description:
        "We aim to become your trusted technology partner, helping your business grow over time.",
    },
  ];

  return (
    <section className="bg-slate-950 py-16 sm:py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-400 backdrop-blur-sm">
            ⭐ Why Choose NovaWeb Studio
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            We Build More Than Websites
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            We combine modern design, reliable development, and ongoing support
            to create websites that help businesses build credibility and grow.
          </p>
        </div>

        {/* Cards */}
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map((item, index) => (
            <div
              key={index}
              className="group flex h-full flex-col rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              <div className="mb-6 transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 flex-grow leading-7 text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          className="mt-16 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 p-6 sm:p-8 lg:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Left */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Ready to Grow Your Business Online?
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
                Whether you're launching a new business or upgrading an
                existing website, we'll build a modern solution tailored to
                your goals.
              </p>
            </div>

            {/* Right */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">

              <div className="rounded-2xl bg-slate-900 p-5 text-center">
                <h3 className="text-3xl font-bold text-cyan-400 sm:text-4xl">
                  50+
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Projects
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 p-5 text-center">
                <h3 className="text-3xl font-bold text-cyan-400 sm:text-4xl">
                  20+
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Clients
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 p-5 text-center">
                <h3 className="text-3xl font-bold text-cyan-400 sm:text-4xl">
                  5★
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Quality
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 p-5 text-center">
                <h3 className="text-3xl font-bold text-cyan-400 sm:text-4xl">
                  24/7
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Support
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}