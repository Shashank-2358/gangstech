import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

const HeroSection = () => (
  <section className="section-spacing relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl dark:bg-blue-500/30" />
      <div className="absolute right-10 top-24 h-56 w-56 rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-500/30" />
    </div>

    <div className="content-container">
      <MotionDiv
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-blue-500 dark:text-blue-300">
          Industrial automation & electrical engineering
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          Reliable power, control, and instrumentation with
          <span className="gradient-text"> Gangstech</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          We design and deliver electrical systems, automation, and instrumentation for process plants and infrastructure—
          from panels and power distribution to commissioning and ongoing field support.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Request a Quote
          </Link>
          <Link
            to="/projects"
            className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-300 dark:hover:text-blue-300"
          >
            View Projects
          </Link>
        </div>
      </MotionDiv>
    </div>
  </section>
);

export default HeroSection;
