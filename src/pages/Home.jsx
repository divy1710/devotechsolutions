import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Layers3,
  MonitorSmartphone,
  PenTool,
  Plug,
  Rocket,
  Search,
  Sparkles,
  SquareCode,
  WandSparkles,
  Globe2,
  LayoutGrid,
  LifeBuoy,
  Target,
} from "lucide-react";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import StatCounter from "../components/StatCounter";
import PortfolioCard from "../components/PortfolioCard";
import CTASection from "../components/CTASection";
import { useLeadModals } from "../context/LeadModalContext";
import {
  aboutMetrics,
  heroStats,
  portfolioProjects,
  processSteps,
  testimonials,
  whyChooseUs,
} from "../data/siteData";

const serviceHighlights = [
  {
    icon: Globe2,
    title: "Custom Website Development",
    description:
      "Elegant responsive websites built with refined structure and clear brand presence.",
    span: "lg:col-span-4 lg:row-span-2",
  },
  {
    icon: LayoutGrid,
    title: "Business Websites",
    description:
      "Professional digital fronts for brands that need trust and clarity at first glance.",
    span: "lg:col-span-4",
  },
  {
    icon: Code2,
    title: "Web Applications",
    description:
      "Scalable product interfaces for SaaS, operations, and internal tooling.",
    span: "lg:col-span-4 lg:row-span-2 bg-[#c2652a] text-white",
  },
  {
    icon: Layers3,
    title: "E-Commerce Solutions",
    description:
      "Conversion-focused storefronts that feel premium and easy to browse.",
    span: "lg:col-span-3",
  },
  {
    icon: Plug,
    title: "API Integration",
    description:
      "Connections that reduce manual work and keep products in sync.",
    span: "lg:col-span-3",
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Support",
    description: "Ongoing support, polish, and performance care after launch.",
    span: "lg:col-span-3",
  },
  {
    icon: Target,
    title: "User Research",
    description:
      "Research that sharpens product direction before design begins.",
    span: "lg:col-span-3",
  },
];

const designHighlights = [
  "User Research",
  "Wireframing",
  "Prototyping",
  "Design Systems",
  "Mobile App Design",
  "Web App Design",
];

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <motion.div
        className="absolute -left-8 top-10 h-32 w-32 rounded-full bg-[#c2652a]/15 blur-3xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-6 bottom-8 h-36 w-36 rounded-full bg-[#d6b08d]/20 blur-3xl"
        animate={{ y: [0, 16, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <div className="gradient-border relative overflow-hidden rounded-[2rem] p-px shadow-[0_30px_90px_rgba(102,79,62,0.12)]">
        <div className="relative overflow-hidden rounded-[1.95rem] border border-brand-border bg-white/80 p-4">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
            alt="Premium interior workspace"
            className="h-[420px] w-full rounded-[1.6rem] object-cover sm:h-[520px]"
          />
          <div className="absolute inset-0 rounded-[1.95rem] bg-gradient-to-t from-[#3a302a]/35 via-transparent to-transparent" />
          <motion.div
            className="absolute left-7 bottom-7 max-w-[210px] rounded-2xl border border-brand-border bg-white/90 p-4 shadow-soft backdrop-blur-md"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-brand-text/50">
              Design system v2.0
            </p>
            <div className="mt-3 space-y-2">
              <div className="h-1.5 rounded-full bg-[#eadfce]" />
              <div className="h-1.5 w-[82%] rounded-full bg-[#eadfce]" />
              <div className="h-1.5 w-[56%] rounded-full bg-[#eadfce]" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { openBooking } = useLeadModals();

  return (
    <>
      <Seo
        title="Home"
        description="Devotech Solutions builds premium editorial-style websites with warm neutral design, Framer Motion transitions, and high-end agency presentation."
        keywords="Devotech Solutions, editorial website, luxury agency, web development, UI UX design"
      />

      <section className="relative overflow-hidden pt-10 pb-16 lg:pb-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-20">
            <Reveal>
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="section-label">Our Expertise</span>
                  <h1 className="max-w-3xl font-serif text-5xl leading-[0.92] tracking-tight text-brand-text sm:text-6xl lg:text-[5.6rem]">
                    Transforming
                    <br />
                    Ideas into
                    <br />
                    <span className="editorial-heading">
                      Digital Excellence
                    </span>
                  </h1>
                  <p className="max-w-xl text-base leading-8 text-brand-text/65 sm:text-lg">
                    We combine warm editorial design, human-centered interfaces,
                    and disciplined engineering to create scalable digital
                    products that feel refined and memorable.
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button to="/services" size="lg">
                    Explore Web Dev
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button to="/contact" variant="secondary" size="lg">
                    UI/UX Design
                  </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    "Editorial layout",
                    "Warm luxury palette",
                    "Scroll reveal motion",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-brand-border bg-white/65 px-4 py-3 text-sm text-brand-text/75 shadow-sm"
                    >
                      <Sparkles className="h-4 w-4 text-brand-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <HeroVisual />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-6 sm:py-10">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {heroStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06}>
                <StatCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Services"
              title="A bento grid of high-end web and design capabilities"
              description="We organize our work around clear service blocks, generous whitespace, and premium card composition that feels closer to a design studio than a typical software agency."
            />
            <span className="hidden rounded-full border border-brand-border bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-text/55 lg:inline-flex">
              Engineering first
            </span>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:auto-rows-[220px]">
            {serviceHighlights.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className={`gradient-border overflow-hidden rounded-[1.85rem] p-px ${service.span}`}
                >
                  <div
                    className={`flex h-full flex-col rounded-[1.8rem] border border-brand-border p-6 transition duration-300 hover:bg-white/80 ${
                      index === 2 ? "bg-[#c2652a] text-white" : "bg-white/70"
                    }`}
                  >
                    <div
                      className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border shadow-sm ${
                        index === 2
                          ? "border-white/15 bg-white/12 text-white"
                          : "border-brand-border bg-brand-surface text-brand-primary"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className={`font-serif text-3xl italic ${index === 2 ? "text-white" : "text-brand-text"}`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-md text-sm leading-7 ${index === 2 ? "text-white/80" : "text-brand-text/70"}`}
                    >
                      {service.description}
                    </p>
                    <div className="mt-auto pt-6">
                      {index === 2 ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          className="bg-white text-brand-text hover:bg-white/95"
                        >
                          Learn More
                        </Button>
                      ) : (
                        <div className="flex items-center gap-2 text-sm text-brand-text/60">
                          <span className="h-px w-10 bg-brand-border" />
                          Premium service
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] border border-brand-border bg-white/70 p-3 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
                  alt="Designer sketching an interface"
                  className="h-full w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-8">
                <SectionHeading
                  eyebrow="UI/UX Design"
                  title={
                    <>
                      Human-centered design that feels{" "}
                      <span className="editorial-heading">intuitive</span>
                    </>
                  }
                  description="We shape calm, confident interfaces through research, wireframing, prototyping, and design systems that are built to scale."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  {designHighlights.map((item) => (
                    <div key={item} className="glass-panel rounded-3xl p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-border bg-white/70 text-brand-primary">
                          <PenTool className="h-4 w-4" />
                        </div>
                        <p className="font-medium text-brand-text">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-6 border-t border-brand-border pt-6 text-sm text-brand-text/65">
                  <div>
                    <span className="block font-serif text-4xl italic text-brand-text">
                      98%
                    </span>
                    <span className="uppercase tracking-[0.2em]">
                      User satisfaction
                    </span>
                  </div>
                  <div>
                    <span className="block font-serif text-4xl italic text-brand-text">
                      40+
                    </span>
                    <span className="uppercase tracking-[0.2em]">
                      Global brands
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-[#3a302a] py-16 text-[#faf5ee] lg:py-24">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-4 text-center lg:mx-auto">
              <span className="inline-flex rounded-full border border-white/10 bg-white/8 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#f5ddca]">
                Our Development Process
              </span>
              <h2 className="font-serif text-5xl italic tracking-tight sm:text-6xl">
                A calm process with disciplined execution
              </h2>
              <p className="text-base leading-8 text-[#faf5ee]/70 sm:text-lg">
                From discovery to deployment, we follow a thoughtful workflow
                that prioritizes clarity, collaboration, and polished delivery.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/6 p-6"
              >
                <span className="pointer-events-none absolute -bottom-2 right-4 select-none font-serif text-[5.5rem] italic text-white/8">
                  {step.step}
                </span>
                <div className="relative space-y-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#f5ddca]">
                    {step.step}
                  </p>
                  <h3 className="font-serif text-3xl italic text-[#faf5ee]">
                    {step.title}
                  </h3>
                  <p className="max-w-sm text-sm leading-7 text-[#faf5ee]/68">
                    {step.description}
                  </p>
                  <div className="h-px w-12 bg-[#f5ddca]/45 transition-all duration-300 group-hover:w-24" />
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] border border-brand-border bg-white/70 p-3 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
                  alt="Editorial workspace"
                  className="h-full w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-8">
                <SectionHeading
                  eyebrow="About"
                  title={
                    <>
                      A studio shaped around{" "}
                      <span className="editorial-heading">human-centered</span>{" "}
                      design
                    </>
                  }
                  description="Devotech Solutions is a modern software development agency specializing in web development and UI/UX design. We help businesses turn ideas into refined digital products through technology, craft, and editorial presentation."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-panel rounded-3xl p-6">
                    <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                      Mission
                    </p>
                    <p className="mt-3 text-base leading-8 text-brand-text/70">
                      To empower businesses through innovative digital solutions
                      that feel elegant, usable, and enduring.
                    </p>
                  </div>
                  <div className="glass-panel rounded-3xl p-6">
                    <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                      Vision
                    </p>
                    <p className="mt-3 text-base leading-8 text-brand-text/70">
                      To become a trusted global technology partner for brands
                      that value craft and clarity.
                    </p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {aboutMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-3xl border border-brand-border bg-white/70 p-5 text-center shadow-sm"
                    >
                      <div className="font-serif text-5xl italic text-brand-text">
                        {metric.value}
                        {metric.suffix}
                      </div>
                      <p className="mt-2 text-xs uppercase tracking-[0.24em] text-brand-text/55">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="max-w-2xl text-base leading-8 text-brand-text/70">
                  Our work is guided by a careful balance of strategy,
                  typography, spacing, and motion. The goal is simple: make
                  every digital touchpoint feel premium.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Portfolio"
            title={
              <>
                Selected work with a{" "}
                <span className="editorial-heading">case study</span> feel
              </>
            }
            description="A small collection of recent work showing our approach to luxury presentation, elegant UI patterns, and clean execution."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {portfolioProjects.slice(0, 4).map((project) => (
              <PortfolioCard key={project.title} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12 lg:py-16">
        <Container>
          <CTASection
            title="Ready to build your next digital product?"
            description="Schedule a consultation with Devotech Solutions and we’ll shape a premium experience around your brand and goals."
            buttonText="Schedule a Consultation"
            onButtonClick={openBooking}
          />
        </Container>
      </section>
    </>
  );
}
