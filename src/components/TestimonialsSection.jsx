import { testimonials } from "../assets/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const TestimonialsSection = () => (
  <section className="section-spacing">
    <div className="content-container">
      <Reveal>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by operations and project teams"
          description="Plant managers and EPC partners rely on Gangstech for disciplined electrical work, clean handovers, and responsive support."
          center
        />
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.08}>
            <article className="glass-panel h-full p-6">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">"{testimonial.quote}"</p>
              <div className="mt-6">
                <p className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
