import { motion } from "framer-motion";
import { ArrowRight, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Button from "../components/Button";
import CTASection from "../components/CTASection";
import {
  aboutMetrics,
  milestones,
  whyChooseUs,
  teamMembers,
  values,
} from "../data/siteData";
import { useLeadModals } from "../context/LeadModalContext";

function TeamCard({ member }) {
  const socials = [
    { icon: Linkedin, label: "LinkedIn", href: member.social.linkedin },
    { icon: Github, label: "GitHub", href: member.social.github },
    { icon: Instagram, label: "Instagram", href: member.social.instagram },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="overflow-hidden rounded-[1.9rem] border border-brand-border bg-white/70 shadow-sm"
    >
      <div className="aspect-[4/4.2] overflow-hidden">
        <img
          src={member.photo}
          alt={member.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
          Team
        </p>
        <h3 className="mt-3 font-serif text-3xl italic text-brand-text">
          {member.name}
        </h3>
        <p className="mt-2 text-sm text-brand-text/65">{member.role}</p>
        <div className="mt-5 flex items-center gap-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white/80 text-brand-text transition hover:-translate-y-0.5 hover:bg-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

export default function About() {
  const { openConsultation } = useLeadModals();

  return (
    <>
      <Seo
        title="About"
        description="Learn about Devotech Solutions, our mission, vision, values, team, and growth timeline."
        keywords="about Devotech Solutions, creative agency, editorial design studio, software company"
      />

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <div className="space-y-6">
              <span className="section-label">About</span>
              <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-brand-text sm:text-6xl lg:text-[5.2rem]">
                A studio built for brands that want to feel{" "}
                <span className="editorial-heading">premium</span>
              </h1>
              <p className="max-w-2xl text-base leading-8 text-brand-text/70 sm:text-lg">
                Devotech Solutions is a modern software development agency
                specializing in Web Development and UI/UX Design. We help
                startups, businesses, and enterprises transform ideas into
                refined digital products through disciplined technology and
                exceptional user experiences.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button to="/services" size="lg">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  onClick={openConsultation}
                  variant="secondary"
                  size="lg"
                >
                  Schedule a Consultation
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-brand-border bg-white/70 p-3 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80"
                alt="Editorial studio workspace"
                className="h-[420px] w-full rounded-[1.6rem] object-cover sm:h-[520px]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {aboutMetrics.map((metric) => (
              <motion.div
                key={metric.label}
                whileHover={{ y: -4 }}
                className="rounded-[1.8rem] border border-brand-border bg-white/70 p-6 text-center shadow-sm"
              >
                <div className="font-serif text-5xl italic text-brand-text">
                  {metric.value}
                  {metric.suffix}
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-brand-text/55">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <motion.div
              whileHover={{ y: -6 }}
              className="glass-panel rounded-[2rem] p-7"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                Mission
              </p>
              <h2 className="mt-4 font-serif text-4xl italic text-brand-text">
                Empower businesses through thoughtful digital craftsmanship
              </h2>
              <p className="mt-4 text-base leading-8 text-brand-text/70">
                We design and build digital products that balance strategy,
                usability, and visual restraint so every interaction feels
                intentional.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -6 }}
              className="glass-panel rounded-[2rem] p-7"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                Vision
              </p>
              <h2 className="mt-4 font-serif text-4xl italic text-brand-text">
                Become a trusted global technology partner
              </h2>
              <p className="mt-4 text-base leading-8 text-brand-text/70">
                Our vision is to support ambitious teams with premium execution,
                clear communication, and a product mindset that compounds over
                time.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Core Values"
            title="The principles behind every engagement"
            description="We keep the team aligned around a small set of values that make execution sharper and collaboration more effective."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {values.map((value) => (
              <motion.article
                key={value.title}
                whileHover={{ y: -6 }}
                className="rounded-[1.8rem] border border-brand-border bg-white/70 p-6 shadow-sm"
              >
                <h3 className="font-serif text-3xl italic text-brand-text">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-brand-text/70">
                  {value.description}
                </p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Team"
            title="A focused team that blends product thinking with craft"
            description="A small, specialized group that keeps the work personal, direct, and consistently premium."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Timeline"
            title="A short path of deliberate growth"
            description="Each milestone raised the quality bar and sharpened our sense of what premium digital work should feel like."
          />
          <div className="mt-12 space-y-4">
            {milestones.map((milestone) => (
              <motion.article
                key={milestone.year}
                whileHover={{ x: 4 }}
                className="rounded-[1.8rem] border border-brand-border bg-white/70 p-6 shadow-sm"
              >
                <div className="grid gap-4 md:grid-cols-[120px_1fr] md:items-start">
                  <div>
                    <p className="font-serif text-4xl italic text-brand-text">
                      {milestone.year}
                    </p>
                    <span className="mt-2 inline-flex rounded-full border border-brand-border bg-white/70 px-3 py-1 text-xs uppercase tracking-[0.22em] text-brand-text/55">
                      Milestone
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl italic text-brand-text">
                      {milestone.title}
                    </h3>
                    <p className="mt-3 max-w-3xl text-sm leading-8 text-brand-text/70">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why Devotech Solutions"
            title="The reasons clients choose us for premium digital work"
            description="An editorial mix of craftsmanship, collaboration, and measurable delivery discipline."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((item) => (
              <motion.article
                key={item.title}
                whileHover={{ y: -6 }}
                className="rounded-[1.8rem] border border-brand-border bg-white/70 p-6 shadow-sm"
              >
                <h3 className="font-serif text-3xl italic text-brand-text">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-brand-text/70">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12 lg:py-16">
        <Container>
          <CTASection
            title="Have a project in mind?"
            description="Start the conversation and we’ll respond by email with the next practical step."
            buttonText="Schedule a Consultation"
            onButtonClick={openConsultation}
          />
        </Container>
      </section>
    </>
  );
}
