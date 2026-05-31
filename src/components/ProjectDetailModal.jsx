import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";

export default function ProjectDetailModal({ project, open, onClose }) {
  return (
    <AnimatePresence>
      {open && project ? (
        <motion.div
          className="fixed inset-0 z-[65] flex items-center justify-center bg-brand-text/35 px-4 py-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-3xl overflow-hidden rounded-[2rem] border border-brand-border bg-brand-background shadow-[0_30px_90px_rgba(102,79,62,0.18)]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-brand-border px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                  Case Study
                </p>
                <h3 className="mt-2 font-serif text-3xl italic text-brand-text sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-brand-text/60">
                  Client: {project.clientName}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white/70 text-brand-text transition hover:bg-white"
                aria-label="Close project modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full min-h-[280px] w-full rounded-[1.5rem] object-cover"
              />
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-brand-border bg-white/70 px-3 py-1 text-xs text-brand-text/70"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <p className="text-base leading-8 text-brand-text/70">
                  {project.caseStudy || project.description}
                </p>
                <div className="rounded-[1.5rem] border border-brand-border bg-white/70 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                    Project Brief
                  </p>
                  <p className="mt-3 text-sm leading-7 text-brand-text/70">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Preview
                  </Button>
                  <Button variant="secondary" onClick={onClose}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
