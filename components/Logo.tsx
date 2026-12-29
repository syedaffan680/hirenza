import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export default function Logo({ size = "md", light = false }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-base",
    md: "w-10 h-10 text-xl",
    lg: "w-12 h-12 text-2xl",
  };

  const textClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className="flex items-center gap-3 group">
      {/* Sleek Spark & H Emblem */}
      <div
        className={`${sizeClasses[size]} rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-indigo-600 flex items-center justify-center font-black text-white shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform relative overflow-hidden`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.3),transparent_70%)]"></div>
        <span className="relative z-10 font-sans tracking-tighter">H</span>
      </div>
      <span
        className={`${textClasses[size]} font-black tracking-tight ${
          light ? "text-white" : "text-slate-900 dark:text-white"
        }`}
      >
        Hirenza<span className="text-teal-500 dark:text-emerald-400">.ai</span>
      </span>
    </div>
  );
}
