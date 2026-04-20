import {
  FiZap,
  FiActivity,
  FiSettings,
  FiTool,
  FiPackage,
  FiCheckCircle,
} from "react-icons/fi";

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export const services = [
  {
    title: "Industrial Automation & Control",
    description:
      "PLC/SCADA integration, process control, and system upgrades for plants that need dependable uptime and clear operator visibility.",
    icon: FiSettings,
  },
  {
    title: "Electrical Engineering & Power Systems",
    description:
      "Design support, MCC and distribution panels, harmonics review, and documentation aligned with site standards and safety norms.",
    icon: FiZap,
  },
  {
    title: "Instrumentation & Calibration",
    description:
      "Field instruments, loop checks, and traceable calibration so measurements stay accurate under real process conditions.",
    icon: FiActivity,
  },
  {
    title: "Testing, Commissioning & Handover",
    description:
      "Structured FAT/SAT planning, punch-list closure, and clean documentation for a smooth takeover by your operations team.",
    icon: FiCheckCircle,
  },
  {
    title: "AMC & On-Site Support",
    description:
      "Preventive maintenance schedules, breakdown response, and spares guidance to keep critical electrical assets running.",
    icon: FiTool,
  },
  {
    title: "Supply of Instruments & Electricals",
    description:
      "Sourcing and logistics for instruments, switchgear, and accessories from trusted OEM channels with proper certifications.",
    icon: FiPackage,
  },
];

export const testimonials = [
  {
    name: "Ramesh K.",
    role: "Plant Manager, Process Industry",
    quote:
      "Gangstech’s commissioning team was methodical—loops were signed off with clear records, and our shift teams felt confident at handover.",
  },
  {
    name: "Sarah Thomas",
    role: "Head of Maintenance, Utilities",
    quote:
      "Their AMC coverage reduced repeat trips. Instrument drift issues dropped once calibration intervals were aligned with our duty cycles.",
  },
  {
    name: "Vikram Desai",
    role: "Project Lead, EPC Partner",
    quote:
      "Strong electrical discipline on panel integration and documentation. Easier for us to close site inspections without last-minute rework.",
  },
];

export const projects = [
  {
    title: "MCC & Power Distribution Upgrade",
    category: "Electrical",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80",
    description:
      "Refurbishment of motor control centres and feeder segregation for a continuous process line with minimal outage windows.",
    tags: ["MCC", "LV Panels", "Shutdown Planning"],
  },
  {
    title: "Water Treatment SCADA Modernization",
    category: "Automation",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    description:
      "PLC and SCADA refresh with alarm rationalization and operator screens tuned for shift handovers.",
    tags: ["SCADA", "PLC", "HMI"],
  },
  {
    title: "Instrumentation Loop Verification",
    category: "Instrumentation",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3ac1f04?auto=format&fit=crop&w=1200&q=80",
    description:
      "Loop checks, I/O mapping, and as-built updates after a major process expansion.",
    tags: ["Loop Checks", "Documentation", "Commissioning"],
  },
  {
    title: "Critical Process Power Resilience",
    category: "Power Systems",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
    description:
      "Selective coordination study and protection settings for critical loads with generator changeover logic.",
    tags: ["Protection", "UPS", "Changeover"],
  },
  {
    title: "Plant-Wide Calibration Program",
    category: "Calibration",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd79a?auto=format&fit=crop&w=1200&q=80",
    description:
      "Traceable calibration roadmap across pressure, temperature, and flow assets with audit-ready certificates.",
    tags: ["Calibration", "Compliance", "Traceability"],
  },
  {
    title: "Fire & Gas System Integration",
    category: "Safety Systems",
    image:
      "https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?auto=format&fit=crop&w=1200&q=80",
    description:
      "Integration support for safety instrumented functions with clear cause-and-effect matrices and test evidence.",
    tags: ["SIS", "Cause & Effect", "Testing"],
  },
];
