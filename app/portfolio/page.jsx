import CTA from "@/components/CTA";
import { Container, SectionHeader, Stats } from "@/components/ui";

const projects = [
  {
    title: "Corporate Website",
    category: "Business",
    description:
      "Professional business website with modern UI, responsive design, and SEO optimization.",
    tech: ["Next.js", "Tailwind CSS", "FastAPI"],
  },
  {
    title: "E-Commerce Store",
    category: "Shopping",
    description:
      "Online shopping platform with secure payments, inventory management, and user accounts.",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Restaurant Website",
    category: "Restaurant",
    description:
      "Restaurant website featuring menus, online reservations, and food ordering.",
    tech: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "School Management",
    category: "Education",
    description:
      "Student, teacher, and attendance management system with a modern dashboard.",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Hospital Portal",
    category: "Healthcare",
    description:
      "Appointment booking, patient management, and doctor dashboard system.",
    tech: ["Next.js", "MySQL"],
  },
  {
    title: "Custom Dashboard",
    category: "Web Application",
    description:
      "Business analytics dashboard with charts, authentication, and reporting features.",
    tech: ["Next.js", "Chart.js", "Tailwind"],
  },
];

const stats = [
  ["50+", "Projects completed"],
  ["20+", "Happy clients"],
  ["15+", "Industries served"],
  ["100%", "Client satisfaction"],
];

export default function PortfolioPage() {
  return (
    <main>
      {/* Hero */}
      <Container className="py-24 sm:py-32">
        <SectionHeader
          as="h1"
          eyebrow="Portfolio"
          title="Our recent projects"
          text="We build modern websites and web applications that help businesses establish a strong online presence and achieve their goals."
        />
      </Container>

      {/* Projects: thin 1px lines between cards */}
      <Container className="pb-24 sm:pb-32">
        <div className="grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              data-aos="fade-up"
              className="flex flex-col bg-white p-8 transition-colors hover:bg-neutral-50"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                {project.category}
              </p>
              <h2 className="mt-4 text-xl font-medium">{project.title}</h2>
              <p className="mt-3 flex-1 leading-7 text-neutral-500">
                {project.description}
              </p>
              <p className="mt-8 text-sm text-neutral-400">
                {project.tech.join(" · ")}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-24">
          <Stats items={stats} />
        </div>
      </Container>

      <CTA
        title="Have a project in mind?"
        text="Let's create a modern, fast, and scalable website that helps your business grow and stand out online."
        showPortfolio={false}
      />
    </main>
  );
}
