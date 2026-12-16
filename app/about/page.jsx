import CTA from "@/components/CTA";
import {
  Container,
  Eyebrow,
  NumberedGrid,
  SectionHeader,
  Stats,
} from "@/components/ui";

const values = [
  {
    title: "Innovation",
    description:
      "We build modern, high-performance websites using the latest technologies.",
  },
  {
    title: "Client First",
    description:
      "Every project is tailored to your business goals and customer needs.",
  },
  {
    title: "Creative Solutions",
    description:
      "We combine creativity with technology to create memorable digital experiences.",
  },
  {
    title: "Clean Code",
    description:
      "Our code is maintainable, scalable, and follows modern development standards.",
  },
  {
    title: "Quality Assurance",
    description:
      "Every project undergoes rigorous testing to ensure excellent performance.",
  },
  {
    title: "Fast Delivery",
    description:
      "We deliver projects on time while maintaining high quality and attention to detail.",
  },
];

const highlights = [
  "Modern UI/UX Design",
  "Responsive for All Devices",
  "Fast Performance & Security",
];

const stats = [
  ["50+", "Projects completed"],
  ["20+", "Happy clients"],
  ["5+", "Years experience"],
  ["24/7", "Support"],
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <Container className="py-24 sm:py-32">
        <SectionHeader
          as="h1"
          eyebrow="About"
          title="Building digital experiences that drive success"
          text="NovaWeb Studio is a modern web development agency specializing in premium websites, web applications, and digital solutions for businesses of all sizes."
        />
      </Container>

      {/* Mission */}
      <section className="border-t border-neutral-200">
        <Container className="grid gap-12 py-24 sm:py-32 lg:grid-cols-2">
          <div data-aos="fade-up">
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              We transform ideas into powerful websites
            </h2>
          </div>

          <div data-aos="fade-up">
            <p className="text-lg leading-8 text-neutral-500">
              Our mission is to help businesses establish a strong online
              presence with beautiful, responsive, and high-performance
              websites.
            </p>

            <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {highlights.map((item) => (
                <li key={item} className="py-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="border-t border-neutral-200">
        <Container className="py-24 sm:py-32">
          <SectionHeader
            eyebrow="Why choose us"
            title="Why businesses choose us"
            text="We are committed to delivering websites that are modern, scalable, and designed to help your business grow."
          />
          <div className="mt-16">
            <NumberedGrid items={values} />
          </div>
        </Container>
      </section>

      {/* Stats */}
      <Container className="pb-24 sm:pb-32">
        <Stats items={stats} />
      </Container>

      <CTA
        title="Let's build something great together"
        text="Whether you need a business website, e-commerce platform, or custom web application, we're ready to help bring your vision to life."
        showPortfolio={false}
      />
    </main>
  );
}
