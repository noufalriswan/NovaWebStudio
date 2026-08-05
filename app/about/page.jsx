import Link from "next/link";
import {
  FaCode,
  FaRocket,
  FaUsers,
  FaLightbulb,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

export default function AboutPage() {
  const values = [
    {
      icon: <FaRocket className="text-5xl text-cyan-400" />,
      title: "Innovation",
      description:
        "We build modern, high-performance websites using the latest technologies.",
    },
    {
      icon: <FaUsers className="text-5xl text-cyan-400" />,
      title: "Client First",
      description:
        "Every project is tailored to your business goals and customer needs.",
    },
    {
      icon: <FaLightbulb className="text-5xl text-cyan-400" />,
      title: "Creative Solutions",
      description:
        "We combine creativity with technology to create memorable digital experiences.",
    },
    {
      icon: <FaCode className="text-5xl text-cyan-400" />,
      title: "Clean Code",
      description:
        "Our code is maintainable, scalable, and follows modern development standards.",
    },
    {
      icon: <FaCheckCircle className="text-5xl text-cyan-400" />,
      title: "Quality Assurance",
      description:
        "Every project undergoes rigorous testing to ensure excellent performance.",
    },
    {
      icon: <FaRocket className="text-5xl text-cyan-400" />,
      title: "Fast Delivery",
      description:
        "We deliver projects on time while maintaining high quality and attention to detail.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 text-center">
        <div
          data-aos="fade-down" data-aos-duration="500"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-400">
            👋 About NovaWeb Studio
          </span>
          <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Building Digital Experiences That Drive Success
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            NovaWeb Studio is a modern web development agency specializing in
            premium websites, web applications, and digital solutions for
            businesses of all sizes.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">

        <div>
          <div
            data-aos="fade-right" data-aos-duration="500"
          >
            <div className="flex h-56 sm:h-72 lg:h-80 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20">
              <FaCode className="text-6xl sm:text-7xl lg:text-8xl text-cyan-400" />
            </div>
          </div>
        </div>
        <div
          data-aos="fade-left" data-aos-duration="500"
        >
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              We Transform Ideas Into Powerful Websites
            </h2>

            <p className="mt-6 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              Our mission is to help businesses establish a strong online
              presence with beautiful, responsive, and high-performance
              websites. We focus on user experience, clean design, and scalable
              development.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Modern UI/UX Design</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Responsive for All Devices</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Fast Performance & Security</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div
            data-aos="fade-down" data-aos-duration="500"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                Why Businesses Choose Us
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
                We are committed to delivering websites that are modern,
                scalable, and designed to help your business grow.
              </p>
            </div>
          </div>
          <div
            data-aos="fade-up" data-aos-duration="500"
          >
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {values.map((item, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8 transition hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
                >
                  <div className="mb-6">{item.icon}</div>

                  <h3 className="text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-900 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 text-center md:grid-cols-4">

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">50+</h2>
            <p className="mt-3 text-slate-400">Projects Completed</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">20+</h2>
            <p className="mt-3 text-slate-400">Happy Clients</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">5+</h2>
            <p className="mt-3 text-slate-400">Years Experience</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">24/7</h2>
            <p className="mt-3 text-slate-400">Support</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div
          data-aos="fade-down" data-aos-duration="500"
        >
          <h2 className="text-4xl font-bold">
            Let's Build Something Amazing Together
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Whether you need a business website, e-commerce platform, or custom
            web application, we're ready to help bring your vision to life.
          </p>
        </div>
        <div
          data-aos="fade-up" data-aos-duration="500"
        >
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