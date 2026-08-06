import Link from "next/link";
import {
  FaArrowRight,
  FaLaptopCode,
  FaShoppingCart,
  FaBuilding,
  FaGraduationCap,
  FaHospital,
  FaUtensils,
  FaGlobe,
} from "react-icons/fa";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Corporate Website",
      category: "Business",
      icon: <FaBuilding className="text-5xl text-cyan-400" />,
      description:
        "Professional business website with modern UI, responsive design, and SEO optimization.",
      tech: ["Next.js", "Tailwind CSS", "FastAPI"],
    },
    {
      title: "E-Commerce Store",
      category: "Shopping",
      icon: <FaShoppingCart className="text-5xl text-cyan-400" />,
      description:
        "Online shopping platform with secure payments, inventory management, and user accounts.",
      tech: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "Restaurant Website",
      category: "Restaurant",
      icon: <FaUtensils className="text-5xl text-cyan-400" />,
      description:
        "Restaurant website featuring menus, online reservations, and food ordering.",
      tech: ["Next.js", "Tailwind CSS"],
    },
    {
      title: "School Management",
      category: "Education",
      icon: <FaGraduationCap className="text-5xl text-cyan-400" />,
      description:
        "Student, teacher, and attendance management system with a modern dashboard.",
      tech: ["React", "Express", "MongoDB"],
    },
    {
      title: "Hospital Portal",
      category: "Healthcare",
      icon: <FaHospital className="text-5xl text-cyan-400" />,
      description:
        "Appointment booking, patient management, and doctor dashboard system.",
      tech: ["Next.js", "MySQL"],
    },
    {
      title: "Custom Dashboard",
      category: "Web Application",
      icon: <FaLaptopCode className="text-5xl text-cyan-400" />,
      description:
        "Business analytics dashboard with charts, authentication, and reporting features.",
      tech: ["Next.js", "Chart.js", "Tailwind"],
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">

      {/* HERO */}
      <section className="flex min-h-[70vh] items-center justify-center px-6 py-20 text-center">
        <div
          data-aos="fade-up"
          data-aos-duration="600"
          data-aos-once="true"
          className="mx-auto max-w-4xl"
        >
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-400">
            💼 Our Portfolio
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Our Recent Projects
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            We build modern websites and web applications that help businesses
            establish a strong online presence and achieve their goals.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (

            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              data-aos-duration="600"
              data-aos-once="true"
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
            >

              <div className="flex h-56 items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                {project.icon}
              </div>

              <div className="flex flex-1 flex-col p-8">

                <span className="w-fit rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-400">
                  {project.category}
                </span>

                <h2 className="mt-5 text-2xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-4 flex-1 leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-slate-800 px-3 py-1 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* STATS */}
      <section className="bg-slate-900 py-20">

        <div className="mx-auto grid max-w-6xl gap-8 px-6 text-center sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">50+</h2>
            <p className="mt-3 text-slate-400">Projects Completed</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">20+</h2>
            <p className="mt-3 text-slate-400">Happy Clients</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">15+</h2>
            <p className="mt-3 text-slate-400">Industries Served</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-cyan-400">100%</h2>
            <p className="mt-3 text-slate-400">Client Satisfaction</p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">

        <div
          data-aos="zoom-in"
          data-aos-duration="600"
          data-aos-once="true"
          className="mx-auto max-w-3xl"
        >
          <FaGlobe className="mx-auto mb-6 text-6xl text-cyan-400" />

          <h2 className="text-4xl font-bold">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-6 text-lg leading-8 text-slate-400">
            Let's create a modern, fast, and scalable website that helps your
            business grow and stand out online.
          </p>

          <Link
            href="/start-project"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30"
          >
            Get Started
            <FaArrowRight />
          </Link>
        </div>

      </section>

    </main>
  );
}