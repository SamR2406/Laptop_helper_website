"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

const steps = [
  ["01", "Answer 5 questions", "Tell us what matters: workload, battery, budget, portability and OS."],
  ["02", "We match your needs", "Every laptop is scored against your answers with clear, practical tradeoffs."],
  ["03", "Shop with confidence", "Compare your strongest options and open UK retailer searches instantly."]
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fbfbfd] px-5 pt-16">
        <motion.div
          className="grain absolute inset-0 opacity-30"
          aria-hidden="true"
          animate={{ backgroundPosition: ["0px 0px", "24px 24px", "0px 0px"] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <h1 className="text-5xl font-bold tracking-normal text-ink sm:text-6xl lg:text-7xl">
            Find your perfect laptop.
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg font-light leading-8 text-gray-500 sm:text-xl">
            Answer five quick questions. We&apos;ll match you with the right machine for your needs and budget — no jargon, no confusion.
          </p>
          <div className="mt-9">
            <Button href="/quiz" className="px-7">
              Get started →
            </Button>
          </div>
        </motion.div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          {steps.map(([number, title, description]) => (
            <div key={number}>
              <p className="text-8xl font-bold leading-none text-gray-100">{number}</p>
              <h2 className="mt-4 text-2xl font-bold text-ink">{title}</h2>
              <p className="mt-3 max-w-sm text-base font-light leading-7 text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
