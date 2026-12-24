import { ArrowRight } from "lucide-react";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import { ourApproach, whyDevoTech } from "../data/siteData";

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="DevoTech Solutions is a software development company focused on building customised software solutions for the manufacturing industry."
      />

      <section className="border-b border-brand-border bg-white py-16 lg:py-24">
        <Container>
          <Reveal>
            <span className="section-eyebrow">About DevoTech Solutions</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
              Technology Built Around Industry.
            </h1>
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-brand-text-secondary sm:text-lg">
              <p>
                DevoTech Solutions is a software development company focused on
                building customised software solutions for the manufacturing
                industry. We aim to digitise and simplify industrial operations
                through modern, reliable, scalable, and user-friendly
                technology.
              </p>
              <p>
                Our mission is to bridge the gap between traditional
                manufacturing processes and modern digital technology—ensuring
                technology adapts to businesses, not the other way around.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button to="/products/vastron" variant="primary" size="lg">
                Explore VASTRON
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/products/twistra" variant="secondary" size="lg">
                Explore TWISTRA
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why DevoTech"
              title="Built With Industry in Mind."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyDevoTech.map((item, index) => (
              <Reveal key={item.code} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-brand-border bg-white p-7 shadow-soft">
                  <span className="font-mono text-xs font-bold text-brand-primary">
                    {item.code}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-text-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-brand-border bg-white py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="How We Deliver Industrial Software."
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ourApproach.map((phase, index) => (
              <Reveal key={phase.step} delay={index * 0.06}>
                <div className="rounded-2xl border border-brand-border bg-brand-background p-6">
                  <span className="font-mono text-sm font-bold text-brand-primary">
                    {phase.step}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-brand-navy">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-text-secondary">
                    {phase.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
