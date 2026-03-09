import React from "react";

/**
 * Consistent W — Spend wordmark for headers and auth.
 * light: for dark backgrounds (brand). dark: for light backgrounds.
 */
export function Wordmark({ variant = "light", size = "md", showSubtitle = true, center = false, className = "" }) {
  const isLight = variant === "light";
  const textClass = isLight ? "text-white" : "text-ink";
  const subtitleClass = isLight ? "text-accent" : "text-accent";

  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl sm:text-4xl",
  };

  return (
    <div className={`font-display font-bold tracking-tight ${center ? "text-center" : ""} ${className}`}>
      <div className={`flex items-baseline gap-1.5 ${center ? "justify-center" : "justify-start"}`}>
        <span
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-extrabold text-white sm:h-9 sm:w-9 sm:text-base"
          aria-hidden
        >
          W
        </span>
        <span className={sizeClasses[size] + " " + textClass}>
          — Spend
        </span>
      </div>
      {showSubtitle && (
        <p className={`mt-0.5 text-sm font-medium ${subtitleClass} tracking-wide`}>
          expense tracker
        </p>
      )}
    </div>
  );
}

export default Wordmark;
