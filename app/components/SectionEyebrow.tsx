import React from "react";

interface SectionEyebrowProps {
  children: React.ReactNode;
  align?: "center" | "start";
  variant?: "light" | "dark";
  className?: string;
}

export default function SectionEyebrow({
  children,
  align = "center",
  variant = "light",
  className = "",
}: SectionEyebrowProps) {
  const isStart = align === "start";
  const isDark = variant === "dark";

  return (
    <div
      className={`relative mb-6 sm:mb-8 inline-flex flex-col items-center ${
        isStart ? "self-start" : "self-center"
      } ${className}`}
    >
      <div
        className={`h-[1px] w-full min-w-[280px] sm:min-w-[380px] ${
          isDark
            ? "bg-gradient-to-r from-transparent via-white/40 to-transparent"
            : "bg-gradient-to-r from-transparent via-black/35 to-transparent"
        }`}
      />
      <span
        className={`py-1.5 sm:py-2 px-5 sm:px-7 text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.22em] uppercase select-none text-center ${
          isDark ? "text-white/90" : "text-[#4a4a4a]"
        }`}
      >
        {children}
      </span>
      <div
        className={`h-[1px] w-full min-w-[280px] sm:min-w-[380px] ${
          isDark
            ? "bg-gradient-to-r from-transparent via-white/40 to-transparent"
            : "bg-gradient-to-r from-transparent via-black/35 to-transparent"
        }`}
      />
    </div>
  );
}
