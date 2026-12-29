import { motion } from "framer-motion";

// Muncul pelan dari bawah saat pertama kali masuk layar.
export default function Reveal({ children, delay = 0, className, hover = false }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -8, transition: { duration: 0.25 } } : undefined}
    >
      {children}
    </motion.div>
  );
}
