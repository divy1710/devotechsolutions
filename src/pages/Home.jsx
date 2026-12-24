import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  Send,
  Layers,
  Cpu,
  BarChart3,
  Factory,
  Database,
  Workflow,
  Globe,
  Zap,
  Plug,
} from "lucide-react";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import HeroTechVisual from "../components/HeroTechVisual";
import VastronDashboard from "../components/VastronDashboard";
import TwistraDashboard from "../components/TwistraDashboard";
import TextileNetworkMarquee from "../components/TextileNetworkMarquee";
import IndustriesSection from "../components/IndustriesSection";
import FaqSection from "../components/FaqSection";
import { useLeadModals } from "../context/LeadModalContext";
import {
  contactDetails,
  ourApproach,
  productsData,
  whatWeBuild,
  whyDevoTech,
} from "../data/siteData";
import { submitLead } from "../utils/email";

const buildIcons = [Factory, Database, Workflow, Globe, Zap, Plug];

const topicPills = [
  "VASTRON Demo",
  "TWISTRA Demo",
  "Custom Software",
  "General Inquiry",
];

const initialContactState = {
  name: "",
  email: "",
  company: "",
  topic: "VASTRON Demo",
  message: "",
  website: "",
};

export default function Home() {
  const { openDemoModal } = useLeadModals();
  const [formData, setFormData] = useState(initialContactState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formData.website) {
      setError("Spam protection triggered.");
      return;
    }
    if (!formData.name || !formData.email || !formData.company || !formData.message) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    const subject = `${formData.topic}: ${formData.company} – DevoTech Solutions`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company}`,
      `Topic: ${formData.topic}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    try {
      await submitLead({
        endpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT,
        subject,
        body,
        payload: formData,
      });
      setSuccess(true);
      setFormData(initialContactState);
    } catch (submitError) {
      setError(submitError.message || "Unable to submit the form right now.");
    } finally {
      setLoading(false);
    }
  };

  const vastron = productsData.vastron;
  const twistra = productsData.twistra;

  return (
    <>
      <Seo
        title="Engineering Software for Smarter Manufacturing"
        description="DevoTech Solutions builds customised manufacturing software solutions including VASTRON for textile manufacturing and TWISTRA for TFO job work management."
        keywords="DevoTech Solutions, manufacturing software, VASTRON, TWISTRA, textile manufacturing software, TFO job work software"
      />

      {/* SECTION 2: HERO */}
      <section className="relative overflow-hidden border-b border-brand-border bg-white py-14 sm:py-20 lg:py-24">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[440px] w-[440px] -translate-y-1/4 translate-x-1/4 rounded-full bg-blue-100/60 blur-3xl"
        />

        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-14">
            <Reveal className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                Manufacturing Technology &amp; Software
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Engineering Software for{" "}
                <span className="bg-gradient-to-r from-brand-primary to-blue-500 bg-clip-text text-transparent">
                  Smarter Manufacturing.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-text-secondary sm:text-lg">
                We build industry-focused software solutions that simplify
                manufacturing operations, optimise workflows, and accelerate
                business growth.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={() => scrollToSection("products")}
                >
                  Explore Our Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => scrollToSection("contact")}
                >
                  Contact Us
                </Button>
              </div>

              {/* Domain Focus Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-brand-border pt-6 sm:grid-cols-3">
                <a
                  href="#vastron"
                  className="group rounded-xl border border-transparent p-2 -ml-2 transition-colors hover:border-blue-100 hover:bg-blue-50/50"
                >
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-primary">
                    Product 01
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-brand-navy group-hover:text-brand-primary">
                    VASTRON
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </span>
                  <span className="block text-xs text-slate-500">
                    Textile Manufacturing
                  </span>
                </a>

                <a
                  href="#twistra"
                  className="group rounded-xl border border-transparent p-2 transition-colors hover:border-blue-100 hover:bg-blue-50/50"
                >
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-primary">
                    Product 02
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-brand-navy group-hover:text-brand-primary">
                    TWISTRA
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </span>
                  <span className="block text-xs text-slate-500">
                    TFO Job Work
                  </span>
                </a>

                <div className="col-span-2 sm:col-span-1 rounded-xl p-2">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Engineering
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-brand-navy">
                    Custom ERP &amp; Web
                  </span>
                  <span className="block text-xs text-slate-500">
                    Industrial Digitisation
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="min-w-0">
              <HeroTechVisual />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* SECTION 3: ABOUT DEVOTECH */}
      <section id="about" className="py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="About DevoTech"
                title="Technology Built Around Industry."
              />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-brand-text-secondary sm:text-lg">
                <p>
                  At DevoTech Solutions, we believe technology should adapt to
                  businesses, not the other way around.
                </p>
                <p>
                  We specialise in developing customised software solutions that
                  address real manufacturing challenges. By combining industry
                  knowledge with modern technology, we help businesses
                  transition towards smarter, more efficient operations.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/about" variant="secondary" size="md">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>

            {/* Architectural Industrial-Tech Split Visual */}
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center justify-between border-b border-brand-border pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary">
                    Digital Transformation Architecture
                  </span>
                  <span className="rounded-md bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-primary">
                    INDUSTRY → DIGITAL
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium leading-relaxed text-brand-navy">
                  Bridging the gap between traditional manufacturing processes
                  and modern digital technology.
                </p>

                <div className="relative mt-6 space-y-3.5">
                  {[
                    {
                      icon: Layers,
                      step: "01",
                      title: "Traditional Floor Operations",
                      detail:
                        "Replacing manual registers and fragmented spreadsheets with structured digital records.",
                    },
                    {
                      icon: Cpu,
                      step: "02",
                      title: "Purpose-Built Software Systems",
                      detail:
                        "Engineered around real production flows—weaving sheds, yarn inward, and TFO job work.",
                    },
                    {
                      icon: BarChart3,
                      step: "03",
                      title: "Actionable Operational Clarity",
                      detail:
                        "Clear visibility across machine efficiency, inventory balances, and shift output.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="group flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition-all hover:border-blue-200 hover:bg-white hover:shadow-soft"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-brand-accent transition-colors group-hover:bg-brand-primary group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-brand-navy">
                              {item.title}
                            </h3>
                            <span className="font-mono text-[11px] font-semibold text-slate-400">
                              {item.step}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-brand-text-secondary">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* SECTION 4: OUR PRODUCTS (PRIMARY FOCUS) */}
      <section
        id="products"
        className="border-y border-brand-border bg-white py-20 lg:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Flagship Products"
              title="Purpose-Built Software for Textile & TFO Manufacturing."
              description="Two dedicated platforms engineered by DevoTech Solutions to digitise core industrial workflows with precision and reliability."
              align="center"
            />
          </Reveal>

          <div className="mt-16 space-y-16 lg:space-y-24">
            {/* PRODUCT 1: VASTRON — Crisp Light Precision Showcase */}
            <Reveal>
              <div
                id="vastron"
                className="overflow-hidden rounded-3xl border border-blue-200/80 bg-gradient-to-br from-slate-50 via-white to-blue-50/60 p-6 shadow-card sm:p-10 lg:p-12"
              >
                <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-semibold text-brand-primary shadow-sm">
                      <span className="h-2 w-2 rounded-full bg-brand-primary" />
                      {vastron.category}
                    </div>

                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                        PRODUCT 01
                      </span>
                      <span className="text-sm font-bold tracking-wide text-brand-primary">
                        {vastron.name}
                      </span>
                    </div>

                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                      {vastron.headline}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-brand-text-secondary">
                      {vastron.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {vastron.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-2.5 rounded-lg border border-slate-200/70 bg-white/80 px-3 py-2 text-xs font-semibold text-brand-navy sm:text-sm"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-brand-primary">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <Button to={vastron.route} variant="primary" size="lg">
                        Explore VASTRON
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="lg"
                        onClick={() =>
                          openDemoModal(
                            "VASTRON – Textile Manufacturing Software",
                          )
                        }
                      >
                        Contact for Demo
                      </Button>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <VastronDashboard />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* PRODUCT 2: TWISTRA — Distinct Deep Navy Operational Showcase */}
            <Reveal>
              <div
                id="twistra"
                className="relative overflow-hidden rounded-3xl border border-slate-800 bg-brand-navy p-6 text-white shadow-elevated sm:p-10 lg:p-12"
              >
                <div className="dark-tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />
                <div className="relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
                  <div className="order-2 min-w-0 lg:order-1">
                    <TwistraDashboard />
                  </div>

                  <div className="order-1 min-w-0 lg:order-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                      <span className="h-2 w-2 rounded-full bg-brand-accent" />
                      {twistra.category}
                    </div>

                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                        PRODUCT 02
                      </span>
                      <span className="text-sm font-bold tracking-wide text-brand-accent">
                        {twistra.name}
                      </span>
                    </div>

                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {twistra.headline}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-slate-300">
                      {twistra.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {twistra.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-100 sm:text-sm"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-brand-accent">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <Button
                        to={twistra.route}
                        size="lg"
                        className="bg-brand-accent text-brand-navy hover:bg-sky-300 shadow-none"
                      >
                        Explore TWISTRA
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outlineLight"
                        size="lg"
                        onClick={() =>
                          openDemoModal("TWISTRA – TFO Job Work Software")
                        }
                      >
                        Contact for Demo
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* OUR TEXTILE INDUSTRY NETWORK */}
      <TextileNetworkMarquee />

      {/* SECTION 5: WHAT WE BUILD */}
      <section className="py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Build"
              title="Software Solutions for Real Business Challenges."
              description="Beyond our flagship platforms, we engineer tailored systems that digitise operations, automate reporting, and connect factory-floor workflows."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whatWeBuild.map((item, index) => {
              const Icon = buildIcons[index] || Factory;
              return (
                <Reveal key={item.number} delay={index * 0.05}>
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-brand-border bg-white p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-card">
                    <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-primary to-brand-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/80 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold tracking-wider text-slate-400">
                          {item.number}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-brand-navy transition-colors group-hover:text-brand-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-brand-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 7: INDUSTRIES WE SERVE */}
      <IndustriesSection onContactClick={() => scrollToSection("contact")} />

      {/* SECTION 8: WHY DEVOTECH */}
      <section className="border-y border-slate-800 bg-brand-navy py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <Reveal>
              <SectionHeading
                eyebrow="Why DevoTech?"
                title="Built With Industry in Mind."
                description="We combine manufacturing domain understanding with disciplined software engineering to deliver systems teams rely on daily."
                dark
              />
              <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0F213E] p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Engineering Standard
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Every module is designed for high-reliability floor usage—clear
                  typography, fast data entry, and zero unnecessary clutter.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
              {whyDevoTech.map((item, index) => (
                <Reveal key={item.code} delay={index * 0.04}>
                  <div className="flex h-full flex-col justify-between bg-[#0F213E] p-6 transition-colors hover:bg-[#13294B]">
                    <div>
                      <span className="font-mono text-xs font-semibold text-brand-accent">
                        {item.code}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 7: OUR APPROACH */}
      <section className="border-b border-brand-border bg-white py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="A Structured Path From Floor Operations to Digital Clarity."
              align="center"
            />
          </Reveal>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-10 hidden h-[2px] bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 lg:block"
            />

            {ourApproach.map((phase, index) => (
              <Reveal key={phase.step} delay={index * 0.07}>
                <div className="group relative h-full rounded-2xl border border-brand-border bg-brand-background p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:bg-white hover:shadow-card">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-blue-200 bg-white font-mono text-sm font-bold text-brand-primary shadow-sm transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    {phase.step}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-brand-navy">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-text-secondary">
                    {phase.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
      <FaqSection onContactClick={() => scrollToSection("contact")} />

      {/* SECTION 11: CONTACT SECTION */}
      <section id="contact" className="py-20 lg:py-28">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card">
            <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
              {/* Left Column */}
              <div className="flex flex-col justify-between bg-brand-navy p-8 text-white sm:p-10 lg:p-12">
                <div>
                  <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                    Get in Touch
                  </span>
                  <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                    Let&apos;s Build Something That Moves Your Business Forward.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    Have a manufacturing business that needs a smarter digital
                    solution? Let&apos;s discuss how DevoTech Solutions can help.
                  </p>
                </div>

                <div className="mt-10 space-y-4 border-t border-slate-800 pt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="inline-flex items-center gap-3 text-base font-semibold text-white transition-colors hover:text-brand-accent"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-brand-accent">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>{contactDetails.email}</span>
                  </a>
                  <p className="text-xs text-slate-400">
                    Reach out to request a demonstration of VASTRON or TWISTRA,
                    or to discuss custom software development.
                  </p>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="p-8 sm:p-10 lg:p-12">
                <h3 className="text-xl font-bold text-brand-navy">
                  Send Us a Message
                </h3>
                <p className="mt-1.5 text-sm text-brand-text-secondary">
                  Select a topic or share your requirements directly.
                </p>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    autoComplete="off"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                  />

                  {/* Topic Quick Select */}
                  <div>
                    <span className="mb-2 block text-xs font-semibold text-brand-navy">
                      Topic
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {topicPills.map((topic) => {
                        const active = formData.topic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setFormData((curr) => ({ ...curr, topic }))
                            }
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "bg-brand-primary text-white shadow-sm"
                                : "border border-brand-border bg-brand-background text-slate-600 hover:border-brand-primary/40 hover:text-brand-navy"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                      <span>Name *</span>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-brand-border bg-brand-background px-3.5 py-2.5 text-sm font-normal text-brand-navy outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/15"
                        placeholder="Your name"
                      />
                    </label>

                    <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                      <span>Email *</span>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-brand-border bg-brand-background px-3.5 py-2.5 text-sm font-normal text-brand-navy outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/15"
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                    <span>Company *</span>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-brand-border bg-brand-background px-3.5 py-2.5 text-sm font-normal text-brand-navy outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/15"
                      placeholder="Company or manufacturing unit name"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                    <span>Message *</span>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="4"
                      className="w-full rounded-lg border border-brand-border bg-brand-background px-3.5 py-2.5 text-sm font-normal text-brand-navy outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/15"
                      placeholder="Tell us about your operations, VASTRON/TWISTRA demo request, or custom software needs."
                    />
                  </label>

                  {error ? (
                    <p className="text-xs font-medium text-red-600">{error}</p>
                  ) : null}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                    <Button type="submit" size="lg" disabled={loading}>
                      <Send className="h-4 w-4" />
                      {loading ? "Sending..." : "Get in Touch"}
                    </Button>
                    {success ? (
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          Prepared for {contactDetails.email}.
                        </span>
                      </div>
                    ) : null}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
