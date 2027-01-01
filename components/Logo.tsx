import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export default function Logo({ size = "md", light = false }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const textClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className="flex items-center gap-3 group">
      {/* Concept A: The Neural Connect */}
      <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full h-full text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform"
        >
          {/* Left Pillar */}
          <path d="M4 12v-6c0-1.1.9-2 2-2h4v16H6c-1.1 0-2-.9-2-2v-6" />
          {/* Right Pillar */}
          <path d="M20 12v-6c0-1.1-.9-2-2-2h-4v16h2c1.1 0 2-.9 2-2v-6" />
          {/* Neural Core */}
          <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" className="animate-pulse" />
        </svg>
      </div>

      <span
        className={`${textClasses[size]} font-black tracking-tight ${
          light ? "text-white" : "text-slate-900 dark:text-white"
        }`}
      >
        Hirenza<span className="text-teal-600 dark:text-teal-400">.ai</span>
      </span>
    </div>
  );
}
