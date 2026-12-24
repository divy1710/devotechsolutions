import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import Container from "./Container";
import BrandLogo from "./BrandLogo";
import { contactDetails } from "../data/siteData";

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

const productLinks = [
  {
    label: "VASTRON",
    description: "Textile Manufacturing Management Software",
    path: "/products/vastron",
  },
  {
    label: "TWISTRA",
    description: "TFO Job Work Management Software",
    path: "/products/twistra",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-brand-navy text-slate-300">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.75fr_0.95fr_1fr]">
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo dark showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              DevoTech Solutions builds customised manufacturing software that
              bridges traditional industrial operations and modern digital
              technology.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-brand-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Products
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {productLinks.map((product) => (
                <li key={product.path}>
                  <Link
                    to={product.path}
                    className="group block transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-brand-accent">
                      {product.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="block text-xs text-slate-400">
                      {product.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={`mailto:${contactDetails.email}`}
                className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-brand-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-accent" />
                <span>{contactDetails.email}</span>
              </a>
              <p className="text-xs leading-relaxed text-slate-400">
                Contact our team to request a product demonstration for VASTRON
                or TWISTRA, or to discuss custom manufacturing software.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline"
              >
                Contact for Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DevoTech Solutions. All Rights Reserved.</p>
          <p>Manufacturing Software &amp; Industrial Digitisation</p>
        </div>
      </Container>
    </footer>
  );
}
