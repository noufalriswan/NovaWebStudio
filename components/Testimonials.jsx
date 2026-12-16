import { Container, SectionHeader } from "@/components/ui";

const testimonials = [
  {
    name: "Aria Whitmore",
    company: "Insight Labs",
    review:
      "ThinkPad AI transformed the way our team creates notes and summarizes content. The interface is clean, the AI responses are fast, and the overall experience feels modern and intuitive. It's a well-crafted application with excellent usability.",
  },
  {
    name: "Sophia Bennett",
    company: "BrightEdge Consulting",
    review:
      "SpendWise has an excellent user interface with a clean layout and smooth navigation. The dashboard is intuitive, and managing expenses feels effortless. The overall design is modern, responsive, and performs flawlessly across devices.",
  },
  {
    name: "Julian Mercer",
    company: "CipherTech Solutions",
    review:
      "The login page has a sleek, modern design with excellent attention to detail. The layout is clean, responsive, and provides a smooth user experience. It gives a professional first impression and reflects high-quality frontend development.",
  },
  {
    name: "Sophia Bennett",
    company: "BrightEdge Consulting",
    review:
      "Working with NovaWeb Studio was a fantastic experience. They transformed our ideas into a professional business website that perfectly represents our brand. The project was completed on schedule, and the quality of work was exceptional.",
  },
];

export default function Testimonials() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50">
      <Container className="py-24 sm:py-32">
        <SectionHeader
          eyebrow="Testimonials"
          title="What our clients say"
          text="We help businesses build modern websites that deliver results. Here's what some of our clients have to say."
        />

        <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <figure key={index} data-aos="fade-up">
              <blockquote className="text-lg leading-8 text-neutral-700">
                &ldquo;{item.review}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-medium text-neutral-900">
                  {item.name}
                </span>
                <span className="text-neutral-500"> — {item.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
