import Link from "next/link";
import React from "react";

export type CtaButtonProps = {
  href: string;
  children?: React.ReactNode;
  label?: string;
  variant?: "black" | "white";
  size?: "default" | "sm";
  id?: string;
  className?: string;
  external?: boolean;
  onClick?: () => void;
};

export default function CtaButton({
  href,
  children,
  label,
  variant = "black",
  size = "default",
  id,
  className = "",
  external = false,
  onClick,
}: CtaButtonProps) {
  const isWhite = variant === "white";
  const isSm = size === "sm";

  const containerClasses = [
    "group inline-flex items-center select-none rounded-full cursor-pointer transition-transform duration-200 active:scale-[0.98]",
    isWhite ? "bg-white text-black shadow-md" : "bg-black text-white shadow-sm",
    isSm
      ? "gap-2.5 pl-4 sm:pl-4.5 pr-1 py-1 sm:pr-1.5 sm:py-1.5"
      : "gap-3 pl-5 sm:pl-6 pr-1.5 py-1.5 sm:pr-2 sm:py-2",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const textClasses = [
    "font-semibold tracking-tight select-none pl-1",
    isWhite ? "text-black" : "text-white",
    isSm ? "text-[13px] sm:text-[13.5px]" : "text-[14.5px] sm:text-[15.5px]",
  ].join(" ");

  const badgeClasses = [
    "flex items-center justify-center rounded-full shadow-2xs shrink-0 transition-transform duration-300",
    isSm ? "h-7 w-7" : "h-8 w-8 sm:h-8.5 sm:w-8.5",
  ].join(" ");

  const arrowClasses = [
    "transition-transform duration-300 ease-out origin-center group-hover:rotate-45",
    isWhite ? "text-white" : "text-black",
    isSm ? "h-3.5 w-3.5" : "h-4 w-4 sm:h-4.5 sm:w-4.5",
  ].join(" ");

  const content = (
    <>
      <span
        className={textClasses}
        style={{
          color: isWhite ? "#000000" : "#ffffff",
          WebkitTextFillColor: isWhite ? "#000000" : "#ffffff",
        }}
      >
        {children || label}
      </span>
      <span
        className={badgeClasses}
        style={{
          backgroundColor: isWhite ? "#000000" : "#FDFCFC",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={arrowClasses}
          aria-hidden="true"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </span>
    </>
  );

  if (external || href.startsWith("http://") || href.startsWith("https://")) {
    return (
      <a
        id={id}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={containerClasses}
        style={{ color: isWhite ? "#000000" : "#ffffff" }}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      id={id}
      href={href}
      onClick={onClick}
      className={containerClasses}
      style={{ color: isWhite ? "#000000" : "#ffffff" }}
    >
      {content}
    </Link>
  );
}
