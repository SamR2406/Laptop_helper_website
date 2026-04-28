"use client";

import Link from "next/link";

const variants = {
  solid: "border-ink bg-ink text-white hover:bg-black disabled:border-gray-300 disabled:bg-gray-300 disabled:text-white",
  ghost: "border-gray-300 bg-transparent text-ink hover:border-ink hover:bg-white disabled:border-gray-200 disabled:text-gray-300"
};

export default function Button({
  children,
  href,
  variant = "solid",
  className = "",
  disabled = false,
  ...props
}) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-lg border px-5 py-3 text-sm font-semibold transition duration-300 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
