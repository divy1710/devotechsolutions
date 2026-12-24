import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import Reveal from "./Reveal";
import { faqItems } from "../data/siteData";

export default function FaqSection({ onContactClick }) {
  const [openIds, setOpenIds] = useState(["q1"]);

  const toggleItem = (id) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section
      id="faq"
      className="border-b border-brand-border bg-brand-background py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          {/* Left Column: Heading, Description, and Desktop Contact CTA */}
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Everything You Need to Know."
                description="Find answers to common questions about DevoTech Solutions, our products, and our software development services."
              />

              <div className="mt-8 hidden rounded-2xl border border-brand-border bg-white p-6 shadow-soft lg:block">
                <p className="text-sm font-bold text-brand-navy">
                  Still have questions or want a product walkthrough?
                </p>
                <p className="mt-1.5 text-sm text-brand-text-secondary">
                  Connect with our team to discuss VASTRON, TWISTRA, or custom
                  manufacturing software.
                </p>
                <div className="mt-5">
                  <Button variant="primary" size="md" onClick={onContactClick}>
                    Contact Us
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Accessible Accordion */}
          <div className="space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openIds.includes(item.id);
              const buttonId = `faq-btn-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <Reveal key={item.id} delay={index * 0.03}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-brand-primary/40 bg-white shadow-soft"
                        : "border-brand-border bg-white hover:border-slate-300"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50 sm:px-6 sm:py-5"
                      >
                        <span className="text-sm font-bold text-brand-navy sm:text-base">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isOpen
                              ? "border-brand-primary bg-brand-primary text-white"
                              : "border-brand-border bg-slate-50 text-brand-navy"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-brand-text-secondary sm:px-6">
                            {item.answer}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Mobile Contact CTA (shown below accordion on mobile/tablet) */}
        <div className="mt-8 rounded-2xl border border-brand-border bg-white p-6 shadow-soft lg:hidden">
          <p className="text-sm font-bold text-brand-navy">
            Still have questions or want a product walkthrough?
          </p>
          <p className="mt-1.5 text-sm text-brand-text-secondary">
            Connect with our team to discuss VASTRON, TWISTRA, or custom
            manufacturing software.
          </p>
          <div className="mt-5">
            <Button
              variant="primary"
              size="md"
              onClick={onContactClick}
              className="w-full sm:w-auto"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
