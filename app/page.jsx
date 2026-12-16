import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/whyChoose";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChoose />
      <Portfolio />
      <Testimonials />
      <CTA />
    </main>
  );
}
