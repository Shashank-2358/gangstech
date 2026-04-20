import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "../assets/content";
import ThemeToggle from "./ThemeToggle";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive
      ? "text-blue-500 dark:text-blue-300"
      : "text-slate-600 hover:text-blue-500 dark:text-slate-300 dark:hover:text-blue-300"
  }`;

const Navbar = ({ theme, onThemeToggle }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur-lg transition-colors dark:border-slate-800 dark:bg-slate-950/70">
      <div className="content-container flex h-[4.5rem] items-center justify-between">
        <NavLink to="/" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          Gangstech
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <NavLink
            to="/contact"
            className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Request a Quote
          </NavLink>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 text-slate-700 transition hover:border-blue-400 dark:border-slate-700 dark:text-slate-200"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="mt-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Request a Quote
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
