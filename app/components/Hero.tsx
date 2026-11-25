"use client";

import Link from "next/link";
import { homeContent } from "@/data/siteContent";
import SectionEyebrow from "./SectionEyebrow";

export default function Hero() {
  const { hero } = homeContent;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#FDFCFC] text-black pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16 flex flex-col items-center text-center">
        {/* Top and Bottom Line Eyebrow Banner */}
        <SectionEyebrow>{hero.badge}</SectionEyebrow>

        {/* Heading */}
        <h1
          id="hero-heading"
          className="max-w-3xl text-2xl font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
          style={{ color: "#1f1f1f" }}
        >
          {hero.headline}
        </h1>

        {/* Description */}
        <p
          id="hero-description"
          className="mt-6 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#3d3d3d] font-normal"
          style={{ color: "#3d3d3d" }}
        >
          {hero.subheadline}
        </p>

        {/* Action Buttons Centered */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            id="hero-cta-audit"
            href={hero.primaryCta.href}
            className="btn-primary inline-flex items-center justify-center rounded-full bg-black px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-white transition-colors hover:bg-slate-800 shadow-sm"
            style={{ color: "#ffffff" }}
          >
            <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
              {hero.primaryCta.label}
            </span>
          </Link>

          <Link
            id="hero-cta-solutions"
            href={hero.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-black transition-colors hover:bg-slate-50 shadow-xs"
            style={{ color: "#000000" }}
          >
            <span style={{ color: "#000000", WebkitTextFillColor: "#000000" }}>
              {hero.secondaryCta.label}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
