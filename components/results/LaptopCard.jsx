"use client";

import { Check } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import MatchScore from "@/components/results/MatchScore";

function formatPrice(range) {
  return `£${range.min.toLocaleString("en-GB")} - £${range.max.toLocaleString("en-GB")}`;
}

export default function LaptopCard({ laptop, featured = false }) {
  return (
    <Card className={`rounded-lg p-6 ${featured ? "lg:p-8" : ""}`}>
      <div className={featured ? "grid gap-8 lg:grid-cols-[1fr_0.65fr]" : ""}>
        <div>
          <MatchScore value={laptop.match_percentage} />
          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gray-400">{laptop.brand}</p>
            <h2 className={`${featured ? "text-3xl lg:text-5xl" : "text-2xl"} mt-2 font-bold tracking-normal text-ink`}>
              {laptop.name}
            </h2>
            <p className="mt-4 text-sm font-light leading-6 text-gray-500">
              {laptop.ram_gb}GB RAM · {laptop.storage_gb}GB storage · {laptop.screen_size_inches}&quot; screen · {laptop.weight_kg}kg
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {laptop.tags.slice(0, featured ? 5 : 3).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>

        <div className={featured ? "lg:pt-14" : ""}>
          <ul className="mt-8 space-y-3">
            {laptop.pros.slice(0, 3).map((pro) => (
              <li key={pro} className="flex gap-3 text-sm font-light leading-6 text-gray-600">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p>
              <span className="block text-sm font-light text-gray-400">Typical UK price</span>
              <span className="text-xl font-bold text-ink">{formatPrice(laptop.price_range_gbp)}</span>
            </p>
            <div className="grid grid-cols-3 gap-2 sm:min-w-64">
              {[
                ["Amazon", laptop.amazon_search_uk],
                ["eBay", laptop.ebay_search_uk],
                ["Currys", laptop.currys_search_uk]
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-gray-300 px-3 py-2 text-center text-xs font-semibold transition hover:border-ink hover:bg-[#fafafa]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
