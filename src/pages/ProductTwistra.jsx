import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import TwistraDashboard from "../components/TwistraDashboard";
import { productsData } from "../data/siteData";
import { useLeadModals } from "../context/LeadModalContext";

export default function ProductTwistra() {
  const { openDemoModal } = useLeadModals();
  const product = productsData.twistra;

  const requestDemo = () =>
    openDemoModal("TWISTRA – TFO Job Work Software");

  return (
    <>
      <Seo
        title="TWISTRA – TFO Job Work Management Software"
        description={product.description}
        keywords="TWISTRA, TFO job work management software, yarn inward tracking, roll-wise production, TPM S/Z tracking, DevoTech Solutions"
      />

      {/* Product Hero (Dark Navy Architectural Theme matching TWISTRA identity) */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-brand-navy py-14 text-white sm:py-20 lg:py-24">
        <div className="dark-tech-grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <Container className="relative">
          <Link
            to="/#products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </Link>

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal className="min-w-0">
              <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                {product.category}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                {product.name}: {product.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  size="lg"
                  className="bg-brand-accent text-brand-navy hover:bg-sky-300 shadow-none"
                  onClick={requestDemo}
                >
                  Contact for Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outlineLight" to="/contact">
                  Get in Touch
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="min-w-0">
              <TwistraDashboard />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Industry Problems It Solves */}
      <section className="py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="TFO Challenges"
              title="Industry Problems TWISTRA Solves."
              description="Engineered to eliminate party-wise lot confusion, weight mismatches, and manual roll tracking in TFO twisting units."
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
              title="Structured Control for TFO Job Work."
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
                Precision Across Every Lot, Roll, and Twist.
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
                See TWISTRA in Action
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Contact DevoTech Solutions to request a demonstration tailored
                to your TFO job work operations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-brand-accent text-brand-navy hover:bg-sky-300 shadow-none"
                  onClick={requestDemo}
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outlineLight" to="/products/vastron">
                  Explore VASTRON
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
