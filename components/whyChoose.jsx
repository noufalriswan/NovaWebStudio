import { Container, NumberedGrid, SectionHeader } from "@/components/ui";

const reasons = [
  {
    title: "Fast Delivery",
    description:
      "We deliver high-quality websites on time without compromising performance or design.",
  },
  {
    title: "Modern Technologies",
    description:
      "We use Next.js, React, Tailwind CSS, FastAPI, and MongoDB to build scalable applications.",
  },
  {
    title: "Secure & Reliable",
    description:
      "Security best practices are applied to protect your data and keep your website safe.",
  },
  {
    title: "SEO Optimized",
    description:
      "Your website is built with SEO-friendly practices to improve visibility on search engines.",
  },
  {
    title: "Dedicated Support",
    description:
      "We're available to help after launch with updates, maintenance, and technical support.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We aim to become your trusted technology partner, helping your business grow over time.",
  },
];

export default function WhyChoose() {
  return (
    <section className="border-t border-neutral-200">
      <Container className="py-24 sm:py-32">
        <SectionHeader
          eyebrow="Why NovaWeb Studio"
          title="We build more than websites"
          text="We combine modern design, reliable development, and ongoing support to create websites that help businesses build credibility and grow."
        />

        <div className="mt-16">
          <NumberedGrid items={reasons} />
        </div>
      </Container>
    </section>
  );
}
