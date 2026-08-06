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
    <main className="min-h-screen overflow-x-hidden bg-slate-950 pt-24 text-white">

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-12 text-center sm:py-16 lg:py-20">
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          data-aos-delay="100"
          data-aos-once="true"
          data-aos-offset="80"
        >
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-400">
            👋 About NovaWeb Studio
          </span>

          <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Building Digital Experiences That Drive Success
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
            NovaWeb Studio is a modern web development agency specializing in
            premium websites, web applications, and digital solutions for
            businesses of all sizes.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2">

        <div data-aos="fade-right">

          <div className="flex h-64 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 sm:h-80">

            <FaCode className="text-8xl text-cyan-400" />

          </div>

        </div>

        <div data-aos="fade-left">

          <h2 className="text-3xl font-bold sm:text-4xl">
            We Transform Ideas Into Powerful Websites
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Our mission is to help businesses establish a strong online presence
            with beautiful, responsive, and high-performance websites.
          </p>

          <div className="mt-8 space-y-4">

            {[
              "Modern UI/UX Design",
              "Responsive for All Devices",
              "Fast Performance & Security",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>{item}</span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Values */}
      <section className="py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div data-aos="fade-up" className="text-center">

            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-400">
              ⭐ Why Choose Us
            </span>

            <h2 className="mt-6 text-4xl font-bold">
              Why Businesses Choose Us
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
              We are committed to delivering websites that are modern,
              scalable, and designed to help your business grow.
            </p>

          </div>

          <div
            data-aos="fade-up"
            className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >

            {values.map((item, index) => (

              <div
                key={index}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
              >

                <div className="mb-6">{item.icon}</div>

                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="bg-slate-900 py-20">

        <div className="mx-auto grid max-w-6xl gap-8 px-6 text-center sm:grid-cols-2 lg:grid-cols-4">

          {[
            ["50+", "Projects Completed"],
            ["20+", "Happy Clients"],
            ["5+", "Years Experience"],
            ["24/7", "Support"],
          ].map(([num, text]) => (

            <div key={text}>

              <h3 className="text-5xl font-bold text-cyan-400">{num}</h3>

              <p className="mt-3 text-slate-400">{text}</p>

            </div>

          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="px-6 py-24 text-center">

        <h2 className="text-4xl font-bold">
          Let's Build Something Amazing Together
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Whether you need a business website, e-commerce platform, or custom
          web application, we're ready to help bring your vision to life.
        </p>

        <Link
          href="/start-project"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30"
        >
          Start Project With Us
          <FaArrowRight />
        </Link>

      </section>

    </main>
  );
}