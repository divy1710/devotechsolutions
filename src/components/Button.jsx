import { Link } from "react-router-dom";

const styles = {
  primary:
    "bg-brand-primary text-white shadow-glow hover:bg-blue-700 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brand-primary/50 focus-visible:ring-offset-2",
  navy:
    "bg-brand-navy text-white shadow-soft hover:bg-brand-navy-light hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brand-navy/50 focus-visible:ring-offset-2",
  secondary:
    "border border-brand-border bg-white text-brand-navy hover:border-brand-primary/40 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-brand-primary/40 focus-visible:ring-offset-2",
  outlineLight:
    "border border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-white/50",
  ghost:
    "text-brand-text-secondary hover:text-brand-primary hover:bg-slate-100/70",
};

const sizes = {
  sm: "px-4 py-2 text-sm font-medium",
  md: "px-5 py-2.5 text-sm font-semibold",
  lg: "px-6 py-3.5 text-sm sm:text-base font-semibold",
};

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  target,
  rel,
  type = "button",
  ariaLabel,
  disabled = false,
}) {
  const base = `inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 outline-none disabled:opacity-60 disabled:pointer-events-none ${styles[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={base} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={base}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
