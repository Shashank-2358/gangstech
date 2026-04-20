import { motion } from "framer-motion";

const MotionDiv = motion.div;

const Reveal = ({ children, delay = 0, className = "" }) => (
  <MotionDiv
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay, ease: "easeOut" }}
  >
    {children}
  </MotionDiv>
);

export default Reveal;
