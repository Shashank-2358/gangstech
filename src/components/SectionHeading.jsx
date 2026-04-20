const SectionHeading = ({ eyebrow, title, description, center = false }) => (
  <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    {eyebrow && (
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
        {eyebrow}
      </p>
    )}
    <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
