import {
  ArrowRight,
  Grid3X3,
  Repeat2,
  Factory,
  Cog,
  ClipboardList,
  SlidersHorizontal,
} from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import Reveal from "./Reveal";
import { industriesWeServe } from "../data/siteData";

const industryIcons = [
  Grid3X3,
  Repeat2,
  Factory,
  Cog,
  ClipboardList,
  SlidersHorizontal,
];

export default function IndustriesSection({ onContactClick }) {
  return (
    <section
      id="industries"
      className="border-t border-brand-border bg-white py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Technology That Understands Your Industry."
            description="Every industry has unique challenges. We build specialised software solutions that align with real business workflows, helping industries simplify operations and embrace digital transformation."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industriesWeServe.map((item, index) => {
            const Icon = industryIcons[index] || Factory;
            const isFeatured = item.featured;

            return (
              <Reveal key={item.number} delay={index * 0.05}>
                <div
                  className={`group relative flex h-full flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 ${
                    isFeatured
                      ? "border-slate-800 bg-brand-navy text-white shadow-elevated hover:border-sky-400/50"
                      : "border-brand-border bg-brand-background/60 text-brand-navy shadow-soft hover:border-brand-primary/40 hover:bg-white hover:shadow-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                          isFeatured
                            ? "border-sky-400/30 bg-sky-400/10 text-brand-accent"
                            : "border-blue-100 bg-white text-brand-primary group-hover:bg-brand-primary group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        {item.productTag ? (
                          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-300">
                            {item.productTag}
                          </span>
                        ) : null}
                        <span
                          className={`font-mono text-xs font-bold ${
                            isFeatured ? "text-slate-400" : "text-slate-400"
                          }`}
                        >
                          {item.number}
                        </span>
                      </div>
                    </div>

                    <h3
                      className={`mt-5 text-lg font-bold tracking-tight ${
                        isFeatured ? "text-white" : "text-brand-navy"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isFeatured
                          ? "text-slate-300"
                          : "text-brand-text-secondary"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`mt-6 h-[2px] w-10 transition-all duration-300 group-hover:w-16 ${
                      isFeatured ? "bg-brand-accent" : "bg-brand-primary/40"
                    }`}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-border bg-brand-background px-6 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
            <div>
              <p className="text-base font-bold text-brand-navy sm:text-lg">
                Have a Unique Industry Requirement?
              </p>
              <p className="mt-1 text-sm text-brand-text-secondary">
                Tell us about your operational workflows and we will help design
                a tailored solution.
              </p>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={onContactClick}
              className="shrink-0"
            >
              Let&apos;s Discuss
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
