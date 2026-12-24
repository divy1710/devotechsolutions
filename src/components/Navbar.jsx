import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import BrandLogo from "./BrandLogo";
import { navLinks } from "../data/siteData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProductsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleHashLink = (hash) => {
    setMenuOpen(false);
    setProductsOpen(false);
    if (location.pathname === "/") {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate(`/#${hash}`);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-brand-border/90 bg-white/95 backdrop-blur-md shadow-soft"
          : "border-b border-transparent bg-brand-background/90 backdrop-blur-md"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <NavLink
          to="/"
          className="inline-flex items-center focus:outline-none"
          aria-label="DevoTech Solutions Home"
        >
          <BrandLogo />
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {navLinks.map((link) => {
            if (link.children) {
              const isProductRoute = location.pathname.startsWith("/products");
              return (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setProductsOpen((prev) => !prev)}
                    aria-expanded={productsOpen}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isProductRoute
                        ? "text-brand-primary bg-blue-50/70"
                        : "text-brand-text-secondary hover:text-brand-navy hover:bg-slate-100/80"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        productsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {productsOpen ? (
                    <div className="absolute left-0 top-full pt-2 w-80">
                      <div className="rounded-xl border border-brand-border bg-white p-2 shadow-elevated">
                        {link.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            className={({ isActive }) =>
                              `block rounded-lg px-3.5 py-3 transition-colors ${
                                isActive
                                  ? "bg-blue-50 text-brand-primary"
                                  : "hover:bg-slate-50 text-brand-navy"
                              }`
                            }
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold tracking-tight">
                                {child.label}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                            </div>
                            <p className="mt-0.5 text-xs text-brand-text-secondary">
                              {child.subtitle}
                            </p>
                          </NavLink>
                        ))}
                        <div className="mt-1 border-t border-brand-border pt-1">
                          <button
                            type="button"
                            onClick={() => handleHashLink("products")}
                            className="w-full rounded-lg px-3.5 py-2 text-left text-xs font-semibold text-brand-primary hover:bg-blue-50/60"
                          >
                            View All Products Overview →
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-primary bg-blue-50/70"
                      : "text-brand-text-secondary hover:text-brand-navy hover:bg-slate-100/80"
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button to="/contact" size="md" variant="primary">
            Contact Us
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-navy transition hover:bg-slate-50 lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {menuOpen ? (
        <div className="border-t border-brand-border bg-white lg:hidden">
          <Container className="space-y-3 py-5">
            <nav className="grid gap-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => {
                if (link.children) {
                  return (
                    <div key={link.label} className="py-1">
                      <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Products
                      </p>
                      <div className="grid gap-1 pl-2">
                        {link.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                              `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                                isActive
                                  ? "bg-blue-50 text-brand-primary"
                                  : "text-brand-navy hover:bg-slate-50"
                              }`
                            }
                          >
                            <span className="font-semibold">{child.label}</span>
                            <span className="block text-xs text-slate-500">
                              {child.subtitle}
                            </span>
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-blue-50 text-brand-primary"
                          : "text-brand-text-secondary hover:bg-slate-50 hover:text-brand-navy"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                );
              })}
            </nav>
            <div className="pt-2 border-t border-brand-border">
              <Button
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="w-full"
              >
                Contact Us
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
