import { NavLink } from "react-router-dom";
import { FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
import { navLinks } from "../assets/content";

const socialLinks = [
  { icon: FiTwitter, href: "https://x.com", label: "Twitter" },
  { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FiMail, href: "mailto:sales@gangstech.com", label: "Email" },
];

const Footer = () => (
  <footer className="border-t border-slate-200/80 bg-white/70 py-10 dark:border-slate-800 dark:bg-slate-950/60">
    <div className="content-container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">Gangstech</p>
        <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
          Electrical systems, industrial automation, instrumentation, and field services for plants that cannot afford unplanned downtime.
        </p>
      </div>

      <nav className="flex flex-wrap gap-4 text-sm">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className="text-slate-600 transition hover:text-blue-500 dark:text-slate-300 dark:hover:text-blue-300"
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 text-slate-700 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-300 dark:hover:text-blue-300"
            aria-label={social.label}
          >
            <social.icon size={18} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
