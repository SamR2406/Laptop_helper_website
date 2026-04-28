"use client";

import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.3 }}
      className={`border border-[#e5e5e5] bg-white shadow-sm ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
