import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  benefits = [],
}) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="gradient-border relative h-full overflow-hidden rounded-[1.9rem] p-px"
    >
      <div className="glass-panel relative flex h-full flex-col rounded-[1.85rem] p-6 transition duration-300 hover:bg-white/80">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-border bg-brand-surface text-brand-primary shadow-sm">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-3xl italic text-brand-text">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-brand-text/70">
          {description}
        </p>
        {benefits.length ? (
          <ul className="mt-5 space-y-2 text-sm text-brand-text/70">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                {benefit}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto pt-6">
          <Button
            variant="secondary"
            size="sm"
            className="w-full justify-center"
          >
            Learn More
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

