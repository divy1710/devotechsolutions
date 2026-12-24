export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow ? (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
            dark
              ? "border border-sky-400/25 bg-sky-400/10 text-sky-300"
              : "border border-blue-200/80 bg-blue-50 text-brand-primary"
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] ${
          dark ? "text-white" : "text-brand-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-slate-300" : "text-brand-text-secondary"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
