import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function PortfolioCard({
  project,
  onCaseStudy,
  caseStudyTo = "/portfolio",
}) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="gradient-border overflow-hidden rounded-[1.9rem] p-px"
    >
      <div className="glass-panel flex h-full flex-col overflow-hidden rounded-[1.85rem] bg-white/70">
        <div className="relative aspect-[16/11] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition duration-700 hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a302a]/72 via-[#3a302a]/10 to-transparent" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
            {project.clientName}
          </p>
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
          <h3 className="mt-5 font-serif text-4xl italic text-brand-text">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-brand-text/70">
            {project.description}
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <Button
              href={project.liveDemo}
              variant="primary"
              size="sm"
              className="flex-1"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
              Live Preview
            </Button>
            <Button
              to={onCaseStudy ? undefined : caseStudyTo}
              onClick={onCaseStudy}
              variant="secondary"
              size="sm"
              className="flex-1"
            >
              <Github className="h-4 w-4" />
              Case Study
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
