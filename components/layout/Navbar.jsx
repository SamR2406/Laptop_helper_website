"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 8);
    const syncResults = () => setHasResults(Boolean(sessionStorage.getItem("laptopmatch_results")));

    onScroll();
    syncResults();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("storage", syncResults);
    window.addEventListener("laptopmatch-results", syncResults);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("storage", syncResults);
      window.removeEventListener("laptopmatch-results", syncResults);
    };
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full bg-white/80 backdrop-blur-md transition duration-300 ${
        hasScrolled ? "border-b border-[#e5e5e5]" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-base font-bold tracking-normal">
          LaptopMatch
        </Link>
        {hasResults ? (
          <Link
            href="/quiz"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold transition hover:border-ink hover:bg-white"
          >
            Retake quiz
          </Link>
        ) : null}
      </nav>
    </header>
  );
}
