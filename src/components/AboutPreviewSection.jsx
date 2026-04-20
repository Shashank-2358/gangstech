import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const metrics = [
  { value: "15+", label: "Years combined field experience" },
  { value: "120+", label: "Commissioning & AMC sites supported" },
  { value: "24/7", label: "Critical breakdown response options" },
];

const AboutPreviewSection = () => (
  <section className="section-spacing">
    <div className="content-container">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="About Gangstech"
            title="Electrical and automation specialists for mission-critical plants"
            description="We combine hands-on site experience with disciplined engineering documentation so your assets stay safe, measurable, and maintainable."
          />
          <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            From greenfield panels to brownfield upgrades, we work alongside your maintenance and projects teams with clear
            scope, transparent progress, and commissioning evidence you can file with confidence.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Learn More About Us
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-panel grid gap-4 p-6 sm:grid-cols-3 lg:grid-cols-1">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-slate-200/60 p-4 dark:border-slate-700/70">
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default AboutPreviewSection;
