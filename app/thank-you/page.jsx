import { FaWhatsapp } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import { ButtonLink, Container } from "@/components/ui";

const nextSteps = [
  "We review your project requirements.",
  "We contact you via phone or email.",
  "We discuss your goals and features.",
  "We begin building your website.",
];

export default function ThankYouPage() {
  return (
    <main>
      <Container narrow className="py-24 sm:py-32">
        <div data-aos="fade-up">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-900">
            <FiCheck size={22} />
          </div>

          <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
            Thank you.
          </h1>

          <p className="mt-6 text-lg leading-8 text-neutral-500">
            Your project request has been submitted. Our team will review your
            requirements and contact you within{" "}
            <span className="text-neutral-900">24 hours</span>.
          </p>

          <h2 className="mt-14 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            What happens next
          </h2>

          <ol className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
            {nextSteps.map((step, index) => (
              <li key={step} className="flex gap-6 py-4">
                <span className="text-sm text-neutral-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink
              href="https://wa.me/916382628624?text=Hello%20NovaWeb%20Studio,%20I%20have%20submitted%20my%20project%20request."
              variant="secondary"
            >
              <FaWhatsapp className="text-green-600" />
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>
    </main>
  );
}
