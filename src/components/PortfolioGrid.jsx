import { Link } from "react-router-dom";
import { projects } from "../assets/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const PortfolioGrid = ({ preview = false }) => {
  const projectList = preview ? projects.slice(0, 4) : projects;

  return (
    <section className="section-spacing">
      <div className="content-container">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Representative work across power, water, process, and safety systems"
            description="Illustrative project snapshots—electrical upgrades, automation rollouts, instrumentation programs, and commissioning support."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projectList.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <article className="glass-panel overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-blue-400/60">
                <img src={project.image} alt={project.title} className="h-48 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-blue-500 dark:text-blue-300">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-300/70 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {preview && (
          <Reveal className="mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-300 dark:hover:text-blue-300"
            >
              View Full Portfolio
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default PortfolioGrid;
