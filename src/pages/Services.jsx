import { ArrowRight } from "lucide-react";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import { whatWeBuild } from "../data/siteData";

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Custom manufacturing software, industry-specific ERP solutions, process digitisation, web applications, automation, and software integration."
      />

      <section className="border-b border-brand-border bg-white py-16 lg:py-24">
        <Container>
          <Reveal>
            <span className="section-eyebrow">What We Build</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
              Software Solutions for Real Business Challenges.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-text-secondary sm:text-lg">
              Alongside our flagship platforms VASTRON and TWISTRA, DevoTech
              Solutions partners with manufacturing businesses to design,
              build, and integrate customised software systems.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whatWeBuild.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-white p-7 shadow-soft">
                  <div>
                    <span className="font-mono text-xs font-bold text-brand-primary">
                      {item.number}
                    </span>
                    <h2 className="mt-3 text-xl font-bold text-brand-navy">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-brand-text-secondary">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 h-[2px] w-10 bg-brand-primary/40" />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-brand-border bg-brand-navy p-8 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Need a Custom Solution for Your Operations?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Share your workflow challenges with us and let&apos;s design
                  a practical, scalable system around your business.
                </p>
              </div>
              <Button to="/contact" size="lg" variant="primary">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
