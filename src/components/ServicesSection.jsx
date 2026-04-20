import { Link } from "react-router-dom";
import { services } from "../assets/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ServicesSection = ({ preview = false }) => {
  const serviceList = preview ? services.slice(0, 3) : services;

  return (
    <section className="section-spacing">
      <div className="content-container">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Electrical, automation, and instrumentation services"
            description="End-to-end support for plants that need safe electrical design, dependable control systems, and accurate field instrumentation."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceList.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 0.08} className="h-full">
                <article className="glass-panel h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/60">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/12 text-blue-500 dark:bg-blue-500/15 dark:text-blue-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {preview && (
          <Reveal className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-300 dark:hover:text-blue-300"
            >
              Explore All Services
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
