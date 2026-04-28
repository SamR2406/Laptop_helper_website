"use client";

import OptionCard from "@/components/quiz/OptionCard";

export default function QuizStep({ question, value, onSelect }) {
  return (
    <section>
      <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-ink sm:text-5xl lg:text-6xl">
        {question.title}
      </h1>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {question.options.map((option) => (
          <OptionCard
            key={option.value}
            option={option}
            selected={value === option.value}
            onSelect={() => onSelect(option.value)}
          />
        ))}
      </div>
    </section>
  );
}
