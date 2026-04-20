import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const pillars = [
  {
    title: "Site-first mindset",
    detail:
      "We plan work around outages, permits, and shift patterns so electrical and automation tasks finish safely without surprise downtime.",
  },
  {
    title: "Clear documentation",
    detail:
      "Drawings, loop folders, and test records are maintained so operations teams inherit systems they can operate and audit.",
  },
  {
    title: "Standards-aware delivery",
    detail:
      "We align with applicable electrical and instrumentation practices and coordinate with your OEM and EPC stakeholders.",
  },
];

const AboutPage = () => (
  <main className="section-spacing">
    <div className="content-container">
      <Reveal>
        <SectionHeading
          eyebrow="About Us"
          title="Gangstech delivers electrical and automation outcomes for industrial clients"
          description="Our focus is industrial automation, electrical systems, and instrumentation—helping plants run safely, efficiently, and with measurable process data."
        />
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="glass-panel p-6">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Our story</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Gangstech grew from field commissioning and panel integration work. Today we support owners and EPCs across
              power, water, process, and infrastructure—combining electrical discipline with practical automation delivery.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass-panel p-6">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Our mission</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              To make complex electrical and control systems dependable for operators: correct protection settings,
              trustworthy instrumentation, and automation that matches how your plant actually runs.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {pillars.map((pillar, index) => (
          <Reveal key={pillar.title} delay={index * 0.08}>
            <article className="glass-panel h-full p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{pillar.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </main>
);

export default AboutPage;
