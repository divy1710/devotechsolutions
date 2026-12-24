import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import VastronDashboard from "../components/VastronDashboard";
import { productsData } from "../data/siteData";
import { useLeadModals } from "../context/LeadModalContext";

export default function ProductVastron() {
  const { openDemoModal } = useLeadModals();
  const product = productsData.vastron;

  const requestDemo = () =>
    openDemoModal("VASTRON – Textile Manufacturing Software");

  return (
    <>
      <Seo
        title="VASTRON – Textile Manufacturing Management Software"
        description={product.description}
        keywords="VASTRON, textile manufacturing software, loom production management, beam management, yarn management, weaving ERP, DevoTech Solutions"
      />

      {/* Product Hero */}
      <section className="relative overflow-hidden border-b border-brand-border bg-white py-14 sm:py-20 lg:py-24">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative">
          <Link
            to="/#products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-primary hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </Link>

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal className="min-w-0">
              <span className="section-eyebrow">{product.category}</span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl lg:leading-[1.1]">
                {product.name}: {product.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-brand-text-secondary sm:text-lg">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button size="lg" variant="primary" onClick={requestDemo}>
                  Contact for Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="secondary" to="/contact">
                  Get in Touch
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="min-w-0">
              <VastronDashboard />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Industry Problems It Solves */}
      <section className="py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Operational Challenges"
              title="Industry Problems VASTRON Solves."
              description="Built to replace manual floor registers, disconnected stock sheets, and delayed shift reporting across weaving units."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {product.problemsSolved.map((problem, index) => (
              <Reveal key={problem.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-brand-border bg-white p-7 shadow-soft">
                  <span className="font-mono text-xs font-bold text-brand-primary">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-brand-navy">
                    {problem.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-text-secondary">
                    {problem.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Feature Explanations */}
      <section className="border-y border-brand-border bg-white py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Platform Capabilities"
              title="Comprehensive Modules for Weaving &amp; Factory Operations."
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {product.featureDetails.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-brand-background p-7">
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                  <div className="mt-5 h-[2px] w-10 bg-brand-primary/50" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits & CTA */}
      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 rounded-3xl border border-brand-border bg-brand-navy p-8 text-white shadow-elevated sm:p-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                Key Benefits
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Bring Clarity to Every Loom and Shift.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-slate-200 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-700/80 bg-[#0F213E] p-7">
              <h3 className="text-xl font-bold text-white">
                See VASTRON in Action
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Contact DevoTech Solutions to schedule a guided walkthrough
                tailored to your textile manufacturing unit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" variant="primary" onClick={requestDemo}>
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outlineLight" to="/products/twistra">
                  Explore TWISTRA
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
