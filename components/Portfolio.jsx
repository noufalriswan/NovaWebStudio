import Link from "next/link";
import {
  FaArrowRight,
  FaLaptopCode,
  FaShoppingCart,
  FaUtensils,
  FaGraduationCap,
  FaHospital,
  FaBuilding,
} from "react-icons/fa";

export default function Portfolio() {
  const projects = [
    {
      title: "Business Website",
      description:
        "Professional company website with modern UI, responsive design, and SEO optimization.",
      icon: <FaBuilding className="text-5xl text-cyan-400" />,
      tech: ["Next.js", "Tailwind", "FastAPI"],
    },
    {
      title: "E-Commerce Store",
      description:
        "Complete online shopping platform with secure payments and product management.",
      icon: <FaShoppingCart className="text-5xl text-cyan-400" />,
      tech: ["React", "MongoDB", "Stripe"],
    },
    {
      title: "Restaurant Website",
      description:
        "Beautiful restaurant website with menu, reservations, and online ordering.",
      icon: <FaUtensils className="text-5xl text-cyan-400" />,
      tech: ["Next.js", "Tailwind", "Firebase"],
    },
    {
      title: "School Management",
      description:
        "Student management portal with attendance, results, and teacher dashboard.",
      icon: <FaGraduationCap className="text-5xl text-cyan-400" />,
      tech: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "Hospital System",
      description:
        "Appointment booking, patient records, and doctor management dashboard.",
      icon: <FaHospital className="text-5xl text-cyan-400" />,
      tech: ["Next.js", "Express", "MySQL"],
    },
    {
      title: "Custom Dashboard",
      description:
        "Analytics dashboard with charts, reports, authentication, and role management.",
      icon: <FaLaptopCode className="text-5xl text-cyan-400" />,
      tech: ["Next.js", "Tailwind", "Chart.js"],
    },
  ];

  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div
          data-aos="fade-up"  data-aos-duration="600"
        >
          <div className="text-center">
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-400">
              🚀 Our Portfolio
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Projects We Can Build
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-400">
              We build modern websites and web applications for startups,
              businesses, schools, restaurants, hospitals, and many other industries.
            </p>
          </div>
        </div>

        {/* Portfolio Cards */}
        <div
          data-aos="fade-up"  data-aos-duration="600" 
        >
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project, index) => (

              <div
                key={index}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className="mb-6">
                  {project.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
                >
                  Start Similar Project
                  <FaArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}