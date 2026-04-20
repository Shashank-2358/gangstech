import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/70 text-slate-700 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
    aria-label="Toggle color theme"
  >
    {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
  </button>
);

export default ThemeToggle;
