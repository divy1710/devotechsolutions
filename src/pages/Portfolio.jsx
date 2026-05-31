import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import PortfolioCard from "../components/PortfolioCard";
import Button from "../components/Button";
import { portfolioProjects } from "../data/siteData";
import ProjectDetailModal from "../components/ProjectDetailModal";

const filters = [
  { label: "All", value: "all" },
  { label: "Web Development", value: "web development" },
  { label: "UI/UX Design", value: "ui/ux design" },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = useMemo(
    () =>
      portfolioProjects.filter(
        (project) =>
          (activeFilter === "all" || project.category === activeFilter) &&
          [
            project.title,
            project.clientName,
            project.description,
            ...(project.technologies || []),
          ]
            .join(" ")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      ),
    [activeFilter, searchTerm],
  );

  return (
    <>
      <Seo
        title="Portfolio"
        description="Browse premium web development and UI/UX design projects by Devotech Solutions."
        keywords="portfolio, web projects, UI UX portfolio, premium agency work"
      />

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-6">
              <span className="section-label">Portfolio</span>
              <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-brand-text sm:text-6xl lg:text-[5.2rem]">
                A luxury portfolio of modern digital product work
              </h1>
              <p className="max-w-2xl text-base leading-8 text-brand-text/70 sm:text-lg">
                Each project reflects our focus on usability, performance, and a
                visual language that feels polished from the first interaction.
              </p>
            </div>
            <div className="rounded-full border border-brand-border bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-text/55">
              Case study presentation
            </div>
          </div>
        </Container>
      </section>

      <section className="py-4 lg:py-6">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3">
              {filters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={
                    activeFilter === filter.value ? "primary" : "secondary"
                  }
                  size="sm"
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
            <label className="w-full max-w-md">
              <span className="sr-only">Search projects</span>
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search projects or clients"
                className="w-full rounded-full border border-brand-border bg-white/70 px-5 py-3 text-sm text-brand-text outline-none placeholder:text-brand-text/35 focus:border-brand-primary/50"
              />
            </label>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
              >
                <PortfolioCard
                  project={project}
                  onCaseStudy={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12 lg:py-16">
        <Container>
          <div className="rounded-[2rem] border border-brand-border bg-[#f4e6d6] p-8 shadow-sm sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <span className="section-label">Selected Work</span>
                <h2 className="font-serif text-4xl italic tracking-tight text-brand-text sm:text-5xl">
                  We build case-study level product experiences
                </h2>
                <p className="text-base leading-8 text-brand-text/70">
                  Every portfolio piece is treated like a brand moment, with
                  careful attention to spacing, hierarchy, and confidence.
                </p>
              </div>
              <Button to="/contact" size="lg">
                Start a Project
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
