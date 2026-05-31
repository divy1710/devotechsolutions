import { ArrowUpRight, Mail } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import {
  contactDetails,
  footerQuickLinks,
  footerServiceLinks,
  navLinks,
  socialLinks,
} from "../data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-[#f4ede4]">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-border bg-white/70 font-serif text-2xl italic text-brand-primary shadow-sm">
                D
              </span>
              <div>
                <p className="font-serif text-3xl italic text-brand-text">
                  DEVOTECH SOLUTIONS
                </p>
                <p className="text-xs uppercase tracking-[0.28em] text-brand-text/55">
                  Premium creative agency
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-8 text-brand-text/70">
              We design warm, human-centered digital experiences for brands that
              want an editorial, high-end agency feel.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white/70 text-brand-text transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-text">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-brand-text/70">
              {footerQuickLinks.map((link) => (
                <li key={link.path}>
                  <Button
                    to={link.path}
                    variant="ghost"
                    size="sm"
                    className="px-0 py-0 text-brand-text/70 hover:text-brand-primary"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-text">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-brand-text/70">
              {footerServiceLinks.map((service) => (
                <li key={service} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-text">
              Contact
            </h3>
            <div className="mt-5 space-y-4 text-sm text-brand-text/70">
              <a
                href={`mailto:${contactDetails.email}`}
                className="flex items-start gap-3 transition hover:text-brand-primary"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{contactDetails.email}</span>
              </a>
              <p className="text-sm leading-7 text-brand-text/60">
                Reach us anytime via email and we&apos;ll respond within 24
                hours.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-brand-border pt-6 text-sm text-brand-text/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Devotech Solutions. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-4">
            {navLinks.map((link) => (
              <Button
                key={link.path}
                to={link.path}
                variant="ghost"
                size="sm"
                className="px-0 py-0 text-brand-text/55 hover:text-brand-primary"
              >
                {link.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
