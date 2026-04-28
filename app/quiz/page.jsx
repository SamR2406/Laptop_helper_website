"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import QuizStep from "@/components/quiz/QuizStep";
import { questions } from "@/data/questions";
import { getLaptopMatches } from "@/lib/matcher";

const variants = {
  enter: { opacity: 0, x: 100 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 }
};

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const question = questions[step];
  const selected = answers[question.id];
  const isFinal = step === questions.length - 1;

  function selectAnswer(value) {
    setAnswers((current) => ({ ...current, [question.id]: value }));
  }

  function continueQuiz() {
    if (!selected) return;

    if (isFinal) {
      const matches = getLaptopMatches(answers, 5);
      sessionStorage.setItem("laptopmatch_answers", JSON.stringify(answers));
      sessionStorage.setItem("laptopmatch_results", JSON.stringify(matches));
      window.dispatchEvent(new Event("laptopmatch-results"));
      router.push("/results");
      return;
    }

    setStep((current) => current + 1);
  }

  return (
    <section className="min-h-screen bg-[#fbfbfd] px-5 pb-16 pt-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <ProgressBar value={((step + 1) / questions.length) * 100} />
        <div className="mt-10 min-h-[520px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <QuizStep question={question} value={selected} onSelect={selectAnswer} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-between gap-4">
          <Button
            type="button"
            variant="ghost"
            disabled={step === 0}
            onClick={() => setStep((current) => Math.max(0, current - 1))}
            className="min-w-28"
          >
            Back
          </Button>
          <Button type="button" disabled={!selected} onClick={continueQuiz} className="min-w-40">
            {isFinal ? "Find my laptop →" : "Continue"}
          </Button>
        </div>
      </div>
    </section>
  );
}
