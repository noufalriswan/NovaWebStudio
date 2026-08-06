import Link from "next/link";
import {
  FaLaptopCode,
  FaShoppingCart,
  FaMobileAlt,
  FaSearch,
  FaServer,
  FaTools,
  FaArrowRight,
} from "react-icons/fa";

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
    <main className="min-h-screen bg-slate-950 text-white pt-24">

      {/* HERO (No AOS) */}
      <section className="mx-auto max-w-7xl px-6 py-10 text-center sm:py-14 lg:py-20">
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          data-aos-once="true"
          data-aos-offset="50"
        >
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-400">
            🚀 Our Services
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Professional Web Development Services
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
            NovaWeb Studio helps businesses establish a strong online presence
            through modern websites, web applications, and digital solutions.
          </p>
        </div>
      </section>

      {/* SERVICES */}

      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div
          data-aos="fade-up"
          data-aos-duration="600"
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <div className="mb-6 transition group-hover:scale-110">
                {service.icon}
              </div>

              <h2 className="text-2xl font-bold">
                {service.title}
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* PROCESS */}

      <section
        className="bg-slate-900 py-20"
        data-aos="fade-up"
        data-aos-duration="600"
      >
        <div className="mx-auto max-w-6xl px-6 text-center">

          <h2 className="text-3xl font-bold sm:text-4xl">
            Our Development Process
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            <div>
              <h3 className="text-5xl font-bold text-cyan-400">01</h3>
              <p className="mt-4 text-slate-400">
                Requirement Discussion
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-cyan-400">02</h3>
              <p className="mt-4 text-slate-400">
                UI / UX Design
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

      <section
        className="px-6 py-20 text-center"
        data-aos="fade-up"
        data-aos-duration="600"
      >
        <h2 className="text-3xl font-bold sm:text-4xl">
          Ready to Start Your Project?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Let's build a fast, secure, and modern website that helps your
          business grow online.
        </p>

        <Link
          href="/start-project"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition-all duration-300 hover:scale-105 hover:bg-cyan-400"
        >
          Start Project
          <FaArrowRight />
        </Link>

      </section>

    </main>
  );
}