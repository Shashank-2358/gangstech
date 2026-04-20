import { useState } from "react";
import { motion } from "framer-motion";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

const initialFormData = {
  name: "",
  email: "",
  company: "",
  message: "",
};

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const ContactForm = () => {
  const MotionForm = motion.form;
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 20) {
      nextErrors.message = "Message should be at least 20 characters.";
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (submitted) setSubmitted(false);
    if (serverError) setServerError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setServerError("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!accessKey || !String(accessKey).trim()) {
      setServerError(
        "Contact form is not configured. Add VITE_WEB3FORMS_ACCESS_KEY to your environment (see .env.example).",
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey.trim(),
          subject: `Gangstech contact: ${formData.name.trim()}`,
          from_name: formData.name.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim() || "—",
          message: formData.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        setServerError(
          typeof data.message === "string" ? data.message : "Could not send your message. Please try again.",
        );
        return;
      }

      setSubmitted(true);
      setFormData(initialFormData);
      setErrors({});
    } catch {
      setServerError("Network error. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MotionForm
      onSubmit={handleSubmit}
      className="glass-panel space-y-5 p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      noValidate
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Your name"
          disabled={submitting}
        />
        {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          placeholder="name@company.com"
          disabled={submitting}
        />
        {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="company">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          value={formData.company}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Your company name"
          disabled={submitting}
        />
        {errors.company && <p className="mt-1 text-xs text-rose-500">{errors.company}</p>}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="message">
          Requirement details
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Describe your plant, scope (e.g. panel upgrade, SCADA, calibration), and any outage window..."
          disabled={submitting}
        />
        {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send Message"}
      </button>

      {serverError && (
        <p className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {serverError}
        </p>
      )}

      {submitted && (
        <p className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
          Thanks for contacting Gangstech. We will get back to you soon.
        </p>
      )}
    </MotionForm>
  );
};

export default ContactForm;
