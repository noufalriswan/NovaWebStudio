import {
  FaLaptopCode,
  FaShoppingCart,
  FaMobileAlt,
  FaSearch,
  FaServer,
  FaTools,
  FaArrowRight,
} from "react-icons/fa";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      icon: <FaLaptopCode className="text-5xl text-cyan-400" />,
      title: "Business Websites",
      description:
        "Professional websites for companies, startups, schools, hospitals, and organizations.",
    },
    {
      icon: <FaShoppingCart className="text-5xl text-cyan-400" />,
      title: "E-Commerce Solutions",
      description:
        "Complete online stores with secure payment gateways and product management.",
    },
    {
      icon: <FaMobileAlt className="text-5xl text-cyan-400" />,
      title: "Responsive Design",
      description:
        "Websites that look and perform perfectly on desktop, tablet, and mobile devices.",
    },
    {
      icon: <FaSearch className="text-5xl text-cyan-400" />,
      title: "SEO Optimization",
      description:
        "Improve your search engine rankings and attract more visitors organically.",
    },
    {
      icon: <FaServer className="text-5xl text-cyan-400" />,
      title: "Web Applications",
      description:
        "Custom dashboards, booking systems, CRMs, and management portals.",
    },
    {
      icon: <FaTools className="text-5xl text-cyan-400" />,
      title: "Maintenance & Support",
      description:
        "Website updates, bug fixes, performance optimization, and technical support.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Hero */}
      <div
        data-aos="fade-down" data-aos-duration="400"
      >
        <section className="py-24 text-center px-6">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-400">
            🚀 Our Services
          </span>

          <h1 className="mt-6 text-5xl font-bold md:text-6xl">
            Professional Web Development Services
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400 leading-8">
            NovaWeb Studio helps businesses establish a strong online presence
            through modern websites, web applications, and digital solutions.
          </p>
        </section>
      </div>
      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div
          data-aos="fade-up" data-aos-duration="400"
        >
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="mb-6">
                  {service.icon}
                </div>

                <h2 className="text-2xl font-bold">
                  {service.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-400">
                  {service.description}
                </p>

                <button className="mt-8 rounded-full border border-cyan-500 px-5 py-2 text-cyan-400 transition hover:bg-cyan-500 hover:text-slate-950">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-900 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">

          <h2 className="text-4xl font-bold">
            Our Development Process
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-4">

            <div>
              <h3 className="text-5xl font-bold text-cyan-400">01</h3>
              <p className="mt-4 text-slate-400">
                Requirement Discussion
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-cyan-400">02</h3>
              <p className="mt-4 text-slate-400">
                UI/UX Design
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-cyan-400">03</h3>
              <p className="mt-4 text-slate-400">
                Development
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-cyan-400">04</h3>
              <p className="mt-4 text-slate-400">
                Testing & Deployment
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <div
          data-aos="fade-up" data-aos-duration="400"
        >
          <h2 className="text-4xl font-bold">
            Ready to Start Your Project?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Let's build a fast, secure, and modern website that helps your
            business grow online.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition hover:scale-105"
          >
            Contact Us
            <FaArrowRight />
          </Link>
        </div>
      </section>

    </main>
  );
}