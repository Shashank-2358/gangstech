import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const contactItems = [
  { icon: FiMail, label: "Email", value: "sales@gangstech.com" },
  { icon: FiPhoneCall, label: "Phone", value: "+91 80 0000 0000" },
  { icon: FiMapPin, label: "Location", value: "Bengaluru, Karnataka, India" },
];

const ContactPage = () => (
  <main className="section-spacing">
    <div className="content-container">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Discuss your electrical, automation, or instrumentation requirement"
            description="Share your site, scope, and timeline. We will respond with a practical next step—site visit, technical clarification, or formal proposal."
          />
          <div className="mt-8 space-y-4">
            {contactItems.map((item) => (
              <div key={item.label} className="glass-panel flex items-center gap-4 p-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/12 text-blue-500 dark:bg-blue-500/20 dark:text-blue-300">
                  <item.icon size={18} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <ContactForm />
      </div>
    </div>
  </main>
);

export default ContactPage;
