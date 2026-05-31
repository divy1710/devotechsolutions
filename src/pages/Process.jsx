import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import { processSteps } from "../data/siteData";

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Process() {
  return (
    <>
      <Seo
        title="Process"
        description="Discover the premium design and development process Devotech Solutions uses to deliver refined digital products."
        keywords="Devotech Solutions process, design process, development process, premium agency"
      />

      <section className="bg-[#3a302a] py-16 text-[#faf5ee] lg:py-24">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-4 text-center lg:mx-auto">
              <span className="inline-flex rounded-full border border-white/10 bg-white/8 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#f5ddca]">
                Process
              </span>
              <h1 className="font-serif text-5xl italic tracking-tight sm:text-6xl">
                A calm, structured path from concept to launch
              </h1>
              <p className="text-base leading-8 text-[#faf5ee]/70 sm:text-lg">
                We use a transparent eight-step process that keeps strategy,
                design, and engineering aligned while preserving the premium
                feel of the final product.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
                    Step {step.step}
                  </p>
                  <h2 className="font-serif text-3xl italic text-[#faf5ee]">
                    {step.title}
                  </h2>
                  <p className="max-w-sm text-sm leading-7 text-[#faf5ee]/68">
                    {step.description}
                  </p>
                  <div className="h-px w-12 bg-[#f5ddca]/45 transition-all duration-300 group-hover:w-24" />
                </div>
                <div className="mt-6 h-1 rounded-full bg-white/10">
                  <div
                    className="h-1 rounded-full bg-[#f5ddca]"
                    style={{ width: `${35 + index * 7}%` }}
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Method"
            title="Disciplined execution, subtle motion, and clear milestones"
            description="Each phase is designed to keep the project moving without sacrificing craft, clarity, or collaboration."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Discovery sessions",
              "Research synthesis",
              "Interactive design reviews",
              "Quality checks before launch",
            ].map((item) => (
              <Reveal key={item}>
                <div className="glass-panel rounded-[1.8rem] p-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                    Included
                  </p>
                  <h3 className="mt-3 font-serif text-3xl italic text-brand-text">
                    {item}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-brand-text/70">
                    A clear checkpoint that keeps the experience premium while
                    the project moves forward.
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
