import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import { navLinks } from "../data/siteData";
import { useLeadModals } from "../context/LeadModalContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openConsultation } = useLeadModals();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-brand-border/80 bg-brand-background/88 backdrop-blur-xl shadow-soft"
          : "bg-transparent"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <NavLink to="/" className="group inline-flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white/70 font-serif text-lg italic text-brand-primary shadow-sm">
            D
          </span>
          <div>
            <p className="font-serif text-2xl italic tracking-tight text-brand-text">
              DEVOTECH SOLUTIONS
            </p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${isActive ? "text-brand-primary" : "text-brand-text/70 hover:text-brand-text"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button onClick={openConsultation} size="md">
            <Sparkles className="h-4 w-4" />
            Get Started
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white/70 text-brand-text transition hover:bg-white lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {menuOpen ? (
        <div className="border-t border-brand-border bg-brand-background/96 backdrop-blur-xl lg:hidden">
          <Container className="space-y-4 py-5">
            <nav className="grid gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm transition ${isActive ? "bg-brand-surface text-brand-text" : "text-brand-text/70 hover:bg-white/60 hover:text-brand-text"}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <Button
              onClick={() => {
                setMenuOpen(false);
                openConsultation();
              }}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" />
              Get Started
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
