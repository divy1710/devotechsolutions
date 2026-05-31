import { motion } from "framer-motion";
import {
  Code2,
  Globe2,
  Layers3,
  LifeBuoy,
  MonitorSmartphone,
  Plug,
  PenTool,
  Search,
  SquareCode,
  WandSparkles,
  LayoutGrid,
  LineChart,
  Target,
} from "lucide-react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import CTASection from "../components/CTASection";
import Button from "../components/Button";
import { useLeadModals } from "../context/LeadModalContext";

const serviceCards = [
  {
    icon: Globe2,
    title: "Custom Website Development",
    description:
      "Modern responsive websites shaped around clarity, trust, and conversion.",
    benefits: [
      "Tailored architecture",
      "Responsive layouts",
      "SEO-aware structure",
    ],
    span: "lg:col-span-4 lg:row-span-2",
  },
  {
    icon: Layers3,
    title: "E-Commerce Solutions",
    description:
      "Online stores and marketplaces designed to feel polished and easy to browse.",
    benefits: ["Catalog systems", "Checkout optimization", "Payment readiness"],
    span: "lg:col-span-4",
  },
  {
    icon: Code2,
    title: "Web Applications",
    description:
      "Custom SaaS and business applications with a refined, scalable interface.",
    benefits: ["Role-based UX", "API-first design", "Secure workflows"],
    span: "lg:col-span-4 lg:row-span-2 bg-[#c2652a] text-white",
  },
  {
    icon: Plug,
    title: "API Integration",
    description:
      "Integrations that keep systems in sync and workflows efficient.",
    benefits: ["Automation", "Reliability", "Connectivity"],
    span: "lg:col-span-3",
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Support",
    description:
      "Ongoing refinement and support that keeps projects moving forward after launch.",
    benefits: ["Monitoring", "Enhancements", "Issue resolution"],
    span: "lg:col-span-3",
  },
  {
    icon: Search,
    title: "User Research",
    description:
      "Careful discovery work that grounds the design direction in user behavior.",
    benefits: ["Interviews", "Journey mapping", "Insights"],
    span: "lg:col-span-3",
  },
  {
    icon: SquareCode,
    title: "Wireframing",
    description:
      "Planning the structure before visuals so the experience stays clear.",
    benefits: ["Structure first", "UX clarity", "Fast iteration"],
    span: "lg:col-span-3",
  },
  {
    icon: WandSparkles,
    title: "Prototyping",
    description:
      "Interactive prototypes that validate ideas with polish and speed.",
    benefits: ["Clickable flows", "Stakeholder alignment", "Validation"],
    span: "lg:col-span-4",
  },
  {
    icon: MonitorSmartphone,
    title: "Web App Design",
    description:
      "Modern interfaces for dashboards and product tools that feel intuitive.",
    benefits: ["Interface systems", "Mobile-first", "Polished visuals"],
    span: "lg:col-span-4",
  },
  {
    icon: LineChart,
    title: "Design Systems",
    description: "Reusable systems that keep products cohesive as they scale.",
    benefits: ["Components", "Consistency", "Governance"],
    span: "lg:col-span-4",
  },
  {
    icon: LayoutGrid,
    title: "Business Websites",
    description:
      "Professional web presences for established brands and growing teams.",
    benefits: ["Fast launch", "Brand-aligned design", "Lead generation"],
    span: "lg:col-span-6",
  },
  {
    icon: Target,
    title: "Mobile App Design",
    description:
      "App interfaces that prioritize clarity, hierarchy, and user comfort.",
    benefits: ["Gesture-aware UI", "Responsive flows", "Visual polish"],
    span: "lg:col-span-6",
  },
];

function Card({ service }) {
  const Icon = service.icon;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className={`gradient-border overflow-hidden rounded-[1.8rem] p-px ${service.span}`}
    >
      <div
        className={`flex h-full flex-col rounded-[1.75rem] border border-brand-border p-6 shadow-sm transition duration-300 hover:bg-white/85 ${
          service.span.includes("bg-[#c2652a]")
            ? "bg-[#c2652a] text-white"
            : "bg-white/70"
        }`}
      >
        <div
          className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border shadow-sm ${
            service.span.includes("bg-[#c2652a]")
              ? "border-white/15 bg-white/10 text-white"
              : "border-brand-border bg-brand-surface text-brand-primary"
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3
          className={`font-serif text-3xl italic ${service.span.includes("bg-[#c2652a]") ? "text-white" : "text-brand-text"}`}
        >
          {service.title}
        </h3>
        <p
          className={`mt-3 text-sm leading-7 ${service.span.includes("bg-[#c2652a]") ? "text-white/82" : "text-brand-text/70"}`}
        >
          {service.description}
        </p>
        <ul className="mt-5 space-y-2 text-sm">
          {service.benefits.map((benefit) => (
            <li
              key={benefit}
              className={`flex items-center gap-2 ${service.span.includes("bg-[#c2652a]") ? "text-white/88" : "text-brand-text/70"}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${service.span.includes("bg-[#c2652a]") ? "bg-white" : "bg-brand-primary"}`}
              />
              {benefit}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <Button
            variant={
              service.span.includes("bg-[#c2652a]") ? "secondary" : "secondary"
            }
            size="sm"
            className={
              service.span.includes("bg-[#c2652a]")
                ? "bg-white text-brand-text hover:bg-white/95"
                : "w-full justify-center"
            }
          >
            Learn More
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Services() {
  const { openConsultation } = useLeadModals();

  return (
    <>
      <Seo
        title="Services"
        description="Explore Devotech Solutions' premium web development and UI/UX design services."
        keywords="web development services, UI UX design services, Devotech Solutions, premium agency"
      />

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-6">
              <span className="section-label">Services</span>
              <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-brand-text sm:text-6xl lg:text-[5.2rem]">
                Beautiful product experiences from concept to launch
              </h1>
              <p className="max-w-2xl text-base leading-8 text-brand-text/70 sm:text-lg">
                We deliver premium design and engineering services for companies
                that need fast, scalable, and polished digital outcomes.
              </p>
            </div>
            <span className="rounded-full border border-brand-border bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-text/55">
              Luxury bento grid
            </span>
          </div>
        </Container>
      </section>

      <section className="py-8 lg:py-16">
        <Container>
          <SectionHeading
            eyebrow="Web Development"
            title="Engineering reliable digital products"
            description="Service cards are arranged in a bento system with generous whitespace, premium borders, and subtle hover motion."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:auto-rows-[220px]">
            {serviceCards.slice(0, 8).map((service) => (
              <Card key={service.title} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <motion.div
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[2rem] border border-brand-border bg-white/70 p-3 shadow-sm"
            >
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
                alt="UI UX design workspace"
                className="h-[420px] w-full rounded-[1.5rem] object-cover"
              />
            </motion.div>
            <div className="space-y-8">
              <SectionHeading
                eyebrow="UI/UX Design"
                title={
                  <>
                    Interfaces that feel{" "}
                    <span className="editorial-heading">intuitive</span>
                  </>
                }
                description="We shape calm, premium interfaces through research, wireframing, prototyping, and systems thinking."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "User Research",
                  "Wireframing",
                  "Prototyping",
                  "Design Systems",
                  "Mobile App Design",
                  "Web App Design",
                ].map((item) => (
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
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12 lg:py-16">
        <Container>
          <CTASection
            title="Need a service package tailored to your roadmap?"
            description="Let’s map the right mix of design and development support for your next release."
            buttonText="Talk to Us"
            onButtonClick={openConsultation}
          />
        </Container>
      </section>
    </>
  );
}
