import { ArrowRight } from "lucide-react";
import Button from "./Button";

export default function CTASection({
  title,
  description,
  buttonText,
  buttonTo = "/contact",
  onButtonClick,
}) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-brand-border bg-[#f4e6d6] px-6 py-12 sm:px-10 sm:py-16">
      <div className="absolute inset-0 bg-grid-fade bg-[length:34px_34px] opacity-[0.08]" />
      <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-serif text-4xl italic tracking-tight text-brand-text sm:text-5xl">
            {title}
          </h2>
          <p className="text-base leading-8 text-brand-text/70 sm:text-lg">
            {description}
          </p>
        </div>
        <Button
          to={onButtonClick ? undefined : buttonTo}
          onClick={onButtonClick}
          size="lg"
          className="shrink-0"
        >
          {buttonText}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
