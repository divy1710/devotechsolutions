import { Link } from "react-router-dom";

const styles = {
  primary:
    "bg-brand-primary text-white shadow-glow hover:-translate-y-0.5 hover:bg-[#b85a22]",
  secondary:
    "border border-brand-border bg-white/70 text-brand-text hover:border-brand-primary/35 hover:bg-white",
  ghost: "text-brand-text/75 hover:bg-black/5",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm font-medium",
  lg: "px-6 py-3.5 text-base font-semibold",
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
}) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full transition duration-300 ${styles[variant]} ${sizes[size]} ${className}`;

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
      className={base}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

