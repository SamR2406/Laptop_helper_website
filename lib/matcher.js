import laptops from "@/data/laptops.json";

const budgetRanges = {
  under_400: { min: 0, max: 400 },
  "400_700": { min: 400, max: 700 },
  "700_1000": { min: 700, max: 1000 },
  over_1000: { min: 1000, max: Number.POSITIVE_INFINITY }
};

function rangesOverlap(a, b) {
  return a.min <= b.max && b.min <= a.max;
}

export function scoreLaptop(laptop, answers) {
  let score = 0;

  if (answers.use_case && laptop.use_cases.includes(answers.use_case)) {
    score += 40;
  }

  const selectedBudget = budgetRanges[answers.budget];
  if (selectedBudget && rangesOverlap(laptop.price_range_gbp, selectedBudget)) {
    score += 25;
  }

  if (answers.battery === "all_day" && laptop.battery_hours >= 8) {
    score += 15;
  } else if (answers.battery === "half_day" && laptop.battery_hours >= 5) {
    score += 15;
  } else if (answers.battery === "not_important") {
    score += 10;
  }

  if (answers.portability === "very" && laptop.portability === "ultraportable") {
    score += 10;
  } else if (answers.portability === "somewhat" && laptop.portability === "portable") {
    score += 10;
  } else if (answers.portability === "not_at_all" && laptop.portability === "desktop-replacement") {
    score += 10;
  }

  if (answers.os === "no_preference") {
    score += 10;
  } else if (answers.os && laptop.os === answers.os) {
    score += 10;
  }

  return score;
}

export function getLaptopMatches(answers, limit = 5) {
  return laptops
    .map((laptop) => {
      const score = scoreLaptop(laptop, answers);
      return {
        ...laptop,
        score,
        match_percentage: Math.min(99, Math.round((score / 100) * 100))
      };
    })
    .sort((a, b) => b.score - a.score || a.price_range_gbp.min - b.price_range_gbp.min)
    .slice(0, limit);
}
