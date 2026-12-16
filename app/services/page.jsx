import CTA from "@/components/CTA";
import { Container, NumberedGrid, SectionHeader } from "@/components/ui";

const services = [
  {
    title: "Business Websites",
    description:
      "Professional websites for companies, startups, schools, hospitals, and organizations.",
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Complete online stores with secure payment gateways and product management.",
  },
  {
    title: "Responsive Design",
    description:
      "Websites that look and perform perfectly on desktop, tablet, and mobile devices.",
  },
  {
    title: "SEO Optimization",
    description:
      "Improve your search engine rankings and attract more visitors organically.",
  },
  {
    title: "Web Applications",
    description:
      "Custom dashboards, booking systems, CRMs, and management portals.",
  },
  {
    title: "Maintenance & Support",
    description:
      "Website updates, bug fixes, performance optimization, and technical support.",
  },
];

const process = [
  "Requirement Discussion",
  "UI / UX Design",
  "Development",
  "Testing & Deployment",
];

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      <Container className="py-24 sm:py-32">
        <SectionHeader
          as="h1"
          eyebrow="Services"
          title="Professional web development services"
          text="NovaWeb Studio helps businesses establish a strong online presence through modern websites, web applications, and digital solutions."
        />
      </Container>

      {/* Services */}
      <Container className="pb-24 sm:pb-32">
        <NumberedGrid items={services} />
      </Container>

      {/* Process */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <Container className="py-24 sm:py-32">
          <SectionHeader eyebrow="Process" title="How we work" />

          <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li
                key={step}
                data-aos="fade-up"
                className="border-t border-neutral-900 pt-6"
              >
                <span className="text-sm text-neutral-400">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-lg font-medium">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CTA
        title="Ready to start your project?"
        text="Let's build a fast, secure, and modern website that helps your business grow online."
      />
    </main>
  );
}
