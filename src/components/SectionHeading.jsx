export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-4xl flex-col gap-5 ${alignment}`}>
      {eyebrow ? <span className="section-label">{eyebrow}</span> : null}
      <div className="space-y-4">
        <h2 className="max-w-3xl font-serif text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-base leading-8 text-brand-text/70 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

