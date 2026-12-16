import { FiArrowRight } from "react-icons/fi";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

const stats = [
  ["50+", "Projects"],
  ["20+", "Clients"],
  ["5★", "Reviews"],
];

export default function Hero() {
  return (
    <section>
      <Container className="py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          <Eyebrow>Web development studio</Eyebrow>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            We build modern websites that grow your business.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-neutral-500 sm:text-lg sm:leading-8">
            NovaWeb Studio helps startups and businesses create beautiful,
            fast, secure, and SEO-friendly websites using modern technologies
            like Next.js, React, Tailwind CSS, and FastAPI.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/start-project">
              Start a project
              <FiArrowRight />
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary">
              View portfolio
            </ButtonLink>
          </div>
        </div>

        <dl className="mt-20 grid max-w-md grid-cols-3 gap-8 border-t border-neutral-200 pt-8">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-neutral-500">{label}</dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
