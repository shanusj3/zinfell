import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { solutionsContent } from "@/data/siteContent";
import FinalCta from "@/app/components/FinalCta";
import SectionEyebrow from "@/app/components/SectionEyebrow";
import CtaButton from "@/app/components/CtaButton";
import QuoteToCashShowcase from "./QuoteToCashShowcase";

export const metadata: Metadata = {
  title: solutionsContent.metadata.title,
  description: solutionsContent.metadata.description,
};

const OFFERING_CARD_STYLES: Record<
  string,
  { svg: string; glow: string }
> = {
  "b2b-agents": {
    svg: "/svg/path3.svg",
    // Matches path3: Rich Peach (#FFDBC2) & Mint (#6BDD8D) & Lilac (#A87CFF)
    glow:
      "radial-gradient(circle, rgba(255, 175, 115, 0.75) 0%, rgba(107, 221, 141, 0.55) 45%, rgba(168, 124, 255, 0.35) 70%, transparent 100%)",
  },
  "saas-copilots": {
    svg: "/svg/path4.svg",
    // Matches path4: Bright Yellow (#FFE991) & Pink Rose (#F8ADE5) & Coral (#FF9292)
    glow:
      "radial-gradient(circle, rgba(255, 215, 50, 0.80) 0%, rgba(248, 140, 215, 0.60) 45%, rgba(255, 110, 110, 0.35) 70%, transparent 100%)",
  },
  "document-data": {
    svg: "/svg/path6.svg",
    // Matches path6: Emerald Mint (#9DFF98) & Blush (#FFB1B2) & Violet (#E1A2FF)
    glow:
      "radial-gradient(circle, rgba(74, 222, 128, 0.75) 0%, rgba(255, 140, 150, 0.55) 45%, rgba(210, 140, 255, 0.40) 70%, transparent 100%)",
  },
  "applications-infra": {
    svg: "/svg/path11.svg",
    // Matches path11: Neon Lemon (#FFFFCD) & Fuchsia (#FF82FD) & Aqua (#3DFFC3)
    glow:
      "radial-gradient(circle, rgba(254, 240, 80, 0.80) 0%, rgba(245, 90, 245, 0.55) 45%, rgba(45, 220, 180, 0.45) 70%, transparent 100%)",
  },
};

const PARTNER_CARD_CONFIG: Record<
  string,
  {
    category: string;
    buttonText: string;
    glow: string;
  }
> = {
  "saas-companies": {
    category: "Software & Platforms",
    buttonText: "Explore AI Solutions",
    // 1. Electric Cyan & Indigo bottom-centered bloom
    glow:
      "radial-gradient(circle at 50% 100%, rgba(56, 189, 248, 0.75) 0%, rgba(99, 102, 241, 0.40) 45%, rgba(255, 255, 255, 0) 75%)",
  },
  "b2b-organizations": {
    category: "Enterprise & Operations",
    buttonText: "Discover Automation",
    // 2. Fresh Emerald & Mint Green bottom-centered bloom
    glow:
      "radial-gradient(circle at 50% 100%, rgba(52, 211, 153, 0.80) 0%, rgba(16, 185, 129, 0.45) 45%, rgba(255, 255, 255, 0) 75%)",
  },
  "publishers-retail": {
    category: "Media & Commerce",
    buttonText: "Explore Media Solutions",
    // 3. Sunset Amber & Coral Rose bottom-centered bloom
    glow:
      "radial-gradient(circle at 50% 100%, rgba(251, 146, 60, 0.85) 0%, rgba(244, 63, 94, 0.45) 45%, rgba(255, 255, 255, 0) 75%)",
  },
};

export default function SolutionsPage() {

  return (
    <div className="relative min-h-screen bg-[#FDFCFC] text-black">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        aria-labelledby="solutions-hero-heading"
        className="relative isolate flex flex-col justify-center overflow-hidden bg-[#FDFCFC] text-black pt-32 pb-24 sm:pt-36 sm:pb-32 lg:pt-40 lg:pb-40"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16 flex flex-col items-center text-center">
          <SectionEyebrow>
            {solutionsContent.hero.badge}
          </SectionEyebrow>

          <h1
            id="solutions-hero-heading"
            className="max-w-3xl text-3xl font-normal leading-[1.18] tracking-tight text-[#1f1f1f] sm:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
            style={{ color: "#1f1f1f" }}
          >
            {solutionsContent.hero.headline}
          </h1>

          <p
            className="mt-5 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#3d3d3d] font-normal"
            style={{ color: "#3d3d3d" }}
          >
            {solutionsContent.hero.subheadline}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <CtaButton
              href={solutionsContent.hero.primaryCta.href}
            >
              {solutionsContent.hero.primaryCta.label}
            </CtaButton>
          </div>
        </div>

        {/* Background path9.svg blooming starburst graphic (Moved down with slow anticlockwise rotation) */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[68%] w-[600px] h-[600px] sm:w-[820px] sm:h-[820px] lg:w-[1040px] lg:h-[1040px] select-none -z-10 opacity-45">
          <style>{`
            @keyframes spin-anticlockwise {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(-360deg); }
            }
          `}</style>
          <div
            className="w-full h-full flex items-center justify-center animate-spin-anticlockwise-slow"
            style={{
              animation: "spin-anticlockwise 200s linear infinite",
              transformOrigin: "50% 50%",
              willChange: "transform",
            }}
          >
            <Image
              src="/svg/path9.svg"
              alt=""
              width={1040}
              height={1040}
              priority
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICE OFFERINGS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
            <SectionEyebrow>
              CORE SERVICE OFFERINGS
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              Intelligent systems built around real business execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {solutionsContent.offerings.map((offering) => {
              const cardStyle =
                OFFERING_CARD_STYLES[offering.id] ||
                OFFERING_CARD_STYLES["b2b-agents"];
              const rawNum = offering.number.replace(/^0+/, "");

              return (
                <div
                  key={offering.id}
                  className="relative flex flex-col justify-between rounded-[32px] sm:rounded-[36px] bg-white p-8 sm:p-10 lg:p-12 border border-black/[0.07] min-h-[380px] sm:min-h-[420px] overflow-hidden"
                >
                  {/* Localized vibrant glow covering ONLY the top-left SVG area */}
                  <div
                    className="absolute -top-6 -left-6 w-44 h-44 sm:w-52 sm:h-52 rounded-full blur-2xl pointer-events-none opacity-55"
                    style={{ background: cardStyle.glow }}
                  />

                  {/* Top: public/svg graphic (path3, path4, path6, path11) + Big number without leading 0 */}
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                      <Image
                        src={cardStyle.svg}
                        alt=""
                        width={64}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-black/25 select-none font-serif">
                      {rawNum}
                    </span>
                  </div>

                  {/* Bottom: Title, Description, and Outcome (Clean Typography on White Canvas) */}
                  <div className="relative z-10 mt-auto pt-10 sm:pt-14 space-y-2.5">
                    <h3 className="text-xl sm:text-[22px] lg:text-[24px] font-semibold text-black tracking-tight">
                      {offering.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] leading-relaxed text-black/75 font-normal">
                      {offering.build}
                    </p>
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-slate-500 font-normal">
                      <span className="font-semibold text-black/80">Outcome:</span>{" "}
                      {offering.outcome}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. B2B SALES & ORDER INTELLIGENCE */}
      <section className="py-16 sm:py-20 lg:py-24 border-t border-black/5 bg-[#FDFCFC]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-10 sm:mb-12 lg:mb-14">
            <SectionEyebrow>
              B2B SALES &amp; ORDER INTELLIGENCE
            </SectionEyebrow>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              Accelerate Quote-to-Cash With Autonomous Sales &amp; Order Assistants
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-slate-600 max-w-2xl font-normal">
              Eliminate manual data entry, accelerate turnaround times, and automate complex quoting workflows across your ERP and sales stack.
            </p>
          </div>

          {/* Interactive Tabbed Feature Showcase Matching Reference Screenshots */}
          <QuoteToCashShowcase />
        </div>
      </section>

      {/* 4. WHO WE PARTNER WITH */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#FDFCFC]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
            <SectionEyebrow>
              WHO WE PARTNER WITH
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              Tailored AI engineering for ambitious B2B and SaaS organizations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {solutionsContent.partners.map((partner) => {
              const config =
                PARTNER_CARD_CONFIG[partner.id] ||
                PARTNER_CARD_CONFIG["saas-companies"];

              return (
                <div
                  key={partner.id}
                  className="relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] bg-white p-7 sm:p-9 border border-black/[0.07] min-h-[380px] sm:min-h-[410px] overflow-hidden"
                >
                  {/* Localized bottom bloom gradient (Centered at bottom with distinct color per card) */}
                  <div
                    className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-64 h-52 sm:w-72 sm:h-60 rounded-full blur-2xl pointer-events-none opacity-85"
                    style={{ background: config.glow }}
                  />

                  {/* Top content: Category, Title, and Description */}
                  <div className="relative z-10 space-y-2.5">
                    <p className="text-[13px] sm:text-[14px] text-slate-500 font-normal">
                      {config.category}
                    </p>
                    <h3 className="text-xl sm:text-[22px] font-semibold text-black tracking-tight">
                      {partner.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] leading-relaxed text-black/70 font-normal">
                      {partner.description}
                    </p>
                  </div>

                  {/* Centered Dark Pill Button */}
                  <div className="relative z-10 mt-auto pt-10 flex justify-center w-full">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-full bg-[#202124] px-7 py-3 text-[14px] font-medium text-white shadow-xs transition-colors hover:bg-black"
                      style={{ color: "#ffffff" }}
                    >
                      <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                        {config.buttonText}
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <FinalCta
        title="Ready to align AI with your business strengths and growth ambitions?"
        description="Start with a focused 15-minute conversation with our engineering team. We'll explore your workflows and map out a clear, practical path to deployment."
        buttonText="Start a Conversation"
        buttonHref="/contact"
      />
    </div>
  );
}
