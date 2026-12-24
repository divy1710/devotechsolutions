import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import {
  textileNetworkRow1,
  textileNetworkRow2,
} from "../data/textileNetwork";

function MarqueeRow({ items, direction = "left", variant = "primary" }) {
  const duplicated = [...items, ...items];
  const trackClass =
    direction === "left" ? "marquee-track-left" : "marquee-track-right";

  return (
    <div className="marquee-wrapper relative w-full overflow-hidden py-2.5">
      {/* Subtle edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-brand-background to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-brand-background to-transparent sm:w-24"
      />

      <div className={`${trackClass} items-center`}>
        {duplicated.map((name, index) => (
          <div
            key={`${name}-${index}`}
            className="flex shrink-0 items-center"
            aria-hidden={index >= items.length ? "true" : undefined}
          >
            <span
              className={`whitespace-nowrap px-4 tracking-tight transition-colors duration-200 sm:px-6 ${
                variant === "primary"
                  ? "text-sm font-semibold text-brand-navy/80 hover:text-brand-primary sm:text-base"
                  : "text-sm font-medium text-slate-600 hover:text-brand-navy sm:text-[15px]"
              }`}
            >
              {name}
            </span>
            <span
              aria-hidden="true"
              className={
                variant === "primary"
                  ? "h-1 w-1 rounded-full bg-slate-300"
                  : "text-xs text-slate-300 select-none"
              }
            >
              {variant === "secondary" ? "/" : null}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TextileNetworkMarquee() {
  return (
    <section
      aria-label="Our Textile Industry Network"
      className="overflow-hidden border-b border-brand-border bg-brand-background py-16 lg:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Growing Together with the Textile Industry"
            title="Connected with the Textile Industry."
            description="Building digital solutions for the evolving textile manufacturing ecosystem."
            align="center"
          />
        </Reveal>
      </Container>

      <div className="mt-10 border-y border-brand-border/80 bg-white/60 py-6">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
          Our Clients
        </p>
        <div className="space-y-2">
          <MarqueeRow
            items={textileNetworkRow1}
            direction="left"
            variant="primary"
          />
          <div className="mx-auto h-px w-full max-w-7xl bg-slate-200/60" />
          <MarqueeRow
            items={textileNetworkRow2}
            direction="right"
            variant="secondary"
          />
        </div>
      </div>

      <Container>
        <p className="mt-5 text-center text-xs text-slate-500">
          Illustrative industry directory representing textile mills, weaving
          industries, fabric manufacturers, traders, TFO units, yarn suppliers,
          and processing houses across Surat &amp; Gujarat.
        </p>
      </Container>
    </section>
  );
}
