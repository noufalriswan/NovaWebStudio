import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Container, SectionHeader } from "@/components/ui";

const projects = [
  {
    title: "Business Website",
    description:
      "Professional company website with modern UI, responsive design, and SEO optimization.",
    tech: ["Next.js", "Tailwind", "FastAPI"],
  },
  {
    title: "E-Commerce Store",
    description:
      "Complete online shopping platform with secure payments and product management.",
    tech: ["React", "MongoDB", "Stripe"],
  },
  {
    title: "Restaurant Website",
    description:
      "Beautiful restaurant website with menu, reservations, and online ordering.",
    tech: ["Next.js", "Tailwind", "Firebase"],
  },
  {
    title: "School Management",
    description:
      "Student management portal with attendance, results, and teacher dashboard.",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Hospital System",
    description:
      "Appointment booking, patient records, and doctor management dashboard.",
    tech: ["Next.js", "Express", "MySQL"],
  },
  {
    title: "Custom Dashboard",
    description:
      "Analytics dashboard with charts, reports, authentication, and role management.",
    tech: ["Next.js", "Tailwind", "Chart.js"],
  },
];

export default function Portfolio() {
  return (
    <section className="border-t border-neutral-200">
      <Container className="py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Portfolio"
            title="Projects we can build"
            text="Modern websites and web applications for startups, businesses, schools, restaurants, hospitals, and many other industries."
          />

          <Link
            href="/portfolio"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-neutral-900 hover:text-neutral-500"
          >
            See all work
            <FiArrowRight />
          </Link>
        </div>

        <ul className="mt-16 border-b border-neutral-200">
          {projects.map((project) => (
            <li
              key={project.title}
              data-aos="fade-up"
              className="grid gap-2 border-t border-neutral-200 py-8 md:grid-cols-12 md:gap-8"
            >
              <h3 className="text-lg font-medium md:col-span-4">
                {project.title}
              </h3>
              <p className="leading-7 text-neutral-500 md:col-span-5">
                {project.description}
              </p>
              <p className="text-sm leading-7 text-neutral-400 md:col-span-3 md:text-right">
                {project.tech.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
