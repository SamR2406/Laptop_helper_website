"use client";

import { motion } from "framer-motion";

export default function OptionCard({ option, selected, onSelect }) {
  const Icon = option.icon;

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.25 }}
      onClick={onSelect}
      className={`flex min-h-28 w-full items-start gap-4 rounded-lg border p-5 text-left transition duration-300 ${
        selected
          ? "border-ink bg-ink text-white"
          : "border-[#e5e5e5] bg-white text-ink hover:border-ink hover:bg-[#fafafa]"
      }`}
      aria-pressed={selected}
    >
      <Icon className={`mt-1 h-5 w-5 shrink-0 ${selected ? "text-white" : "text-accent"}`} aria-hidden="true" />
      <span>
        <span className="block text-base font-bold">{option.title}</span>
        <span className={`mt-1 block text-sm font-light leading-6 ${selected ? "text-white/75" : "text-gray-500"}`}>
          {option.description}
        </span>
      </span>
    </motion.button>
  );
}
