"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import LaptopCard from "@/components/results/LaptopCard";
import Button from "@/components/ui/Button";

export default function ResultsPage() {
  const [results, setResults] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("laptopmatch_results");
    setResults(stored ? JSON.parse(stored) : []);
  }, []);

  if (results === null) {
    return <section className="min-h-screen bg-[#fbfbfd] px-5 pt-28" />;
  }

  if (results.length === 0) {
    return (
      <section className="min-h-screen bg-[#fbfbfd] px-5 pt-28 text-center">
        <h1 className="text-4xl font-bold text-ink sm:text-6xl">No results saved.</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg font-light leading-8 text-gray-500">
          Take the quiz and LaptopMatch will keep your recommendations here for this browser session.
        </p>
        <div className="mt-8">
          <Button href="/quiz">Start the quiz →</Button>
        </div>
      </section>
    );
  }

  const [best, ...others] = results;

  return (
    <section className="min-h-screen bg-[#fbfbfd] px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Your strongest matches</p>
          <h1 className="mt-4 text-4xl font-bold tracking-normal text-ink sm:text-6xl lg:text-7xl">
            Built around the way you work.
          </h1>
          <p className="mt-5 text-lg font-light leading-8 text-gray-500">
            These laptops scored highest against your priorities for budget, battery life, portability, operating system and workload.
          </p>
        </motion.div>

        <div className="mt-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <LaptopCard laptop={best} featured />
          </motion.div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {others.map((laptop, index) => (
            <motion.div
              key={laptop.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 + index * 0.1 }}
            >
              <LaptopCard laptop={laptop} />
            </motion.div>
          ))}
        </div>

        <div className="mt-16 border-t border-gray-200 pt-10 text-center">
          <p className="text-lg font-light text-gray-500">
            Not quite right?{" "}
            <Link href="/quiz" className="font-semibold text-ink underline decoration-gray-300 underline-offset-4 hover:decoration-ink">
              Retake the quiz
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
