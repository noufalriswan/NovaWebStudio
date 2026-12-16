import { FiArrowRight } from "react-icons/fi";
import { ButtonLink, Container } from "@/components/ui";

export default function CTA({
  title = "Ready to build your website?",
  text = "Whether you need a business website, e-commerce platform, portfolio, or custom web application, NovaWeb Studio is here to turn your ideas into reality.",
  showPortfolio = true,
}) {
  return (
    <section className="border-t border-neutral-200">
      <Container className="py-24 text-center sm:py-32">
        <div data-aos="fade-up">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-500 sm:text-lg sm:leading-8">
            {text}
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/start-project">
              Start your project
              <FiArrowRight />
            </ButtonLink>
            {showPortfolio && (
              <ButtonLink href="/portfolio" variant="secondary">
                View portfolio
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
