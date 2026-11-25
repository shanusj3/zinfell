import type { Metadata } from "next";
import Link from "next/link";
import { processContent } from "@/data/siteContent";
import FinalCta from "@/app/components/FinalCta";
import SectionEyebrow from "@/app/components/SectionEyebrow";

export const metadata: Metadata = {
  title: processContent.metadata.title,
  description: processContent.metadata.description,
};

function BlueCheckBadge() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 shrink-0 text-[#2563EB]"
      aria-hidden="true"
    >
      <path
        d="M12 2L14.4 3.7L17.3 3.5L18.8 6L21.4 7.2L21.3 10.1L23 12.3L21.6 14.8L22.1 17.7L19.4 18.7L18.3 21.4L15.5 21L13.5 23L11.1 21.6L8.2 22.1L6.9 19.5L4.2 18.5L4.5 15.6L2.6 13.6L3.8 11L3.1 8.1L5.7 6.9L6.6 4.2L9.4 4.4L12 2Z"
        fill="currentColor"
      />
      <path
        d="M9 12.5L11 14.5L15.5 9.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const stepHighlights = [
  [
    "Current operations & workflow audit",
    "High-value AI opportunity mapping",
    "Technical feasibility & ROI alignment",
  ],
  [
    "Agent logic & integration specifications",
    "Knowledge retrieval & context boundaries",
    "Enterprise privacy & security guardrails",
  ],
  [
    "Custom agent & workflow buildout",
    "Real-world edge case stress testing",
    "Deterministic accuracy benchmarks",
  ],
  [
    "Seamless production environment rollout",
    "Full IP & technical documentation handover",
    "Ongoing support & system expansion",
  ],
];

export default function ProcessPage() {

  return (
    <div className="relative min-h-screen bg-[#FDFCFC] text-black">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        aria-labelledby="process-hero-heading"
        className="relative isolate flex flex-col items-center justify-center overflow-hidden bg-[#FDFCFC] text-black pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16 flex flex-col items-center text-center">
          <SectionEyebrow>
            {processContent.hero.badge}
          </SectionEyebrow>

          <h1
            id="process-hero-heading"
            className="max-w-3xl text-2xl font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
            style={{ color: "#1f1f1f" }}
          >
            {processContent.hero.headline}
          </h1>

          <p
            id="process-hero-description"
            className="mt-6 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#3d3d3d] font-normal"
            style={{ color: "#3d3d3d" }}
          >
            {processContent.hero.subheadline}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              id="process-hero-cta-primary"
              href={processContent.hero.primaryCta.href}
              className="btn-primary inline-flex items-center justify-center rounded-full bg-black px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-white transition-colors hover:bg-slate-800 shadow-sm"
              style={{ color: "#ffffff" }}
            >
              <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                {processContent.hero.primaryCta.label}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 4-STEP JOURNEY */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
            <SectionEyebrow>
              OUR 4-STEP JOURNEY
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              A transparent path from architectural blueprint to scaled production.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {processContent.steps.map((step, idx) => {
              const stepNum = parseInt(step.number, 10) || idx + 1;
              return (
                <div
                  key={step.number}
                  className="rounded-[24px] sm:rounded-[28px] bg-white p-7 sm:p-9 border border-black/[0.08] flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                >
                  <div>
                    {/* Step count in top */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="flex h-7 px-3 items-center justify-center rounded-full bg-black/5 text-xs font-mono font-bold text-black border border-black/5">
                        STEP {stepNum}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold text-black tracking-tight leading-snug">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[14.5px] leading-relaxed text-black/70 font-normal">
                      {step.description}
                    </p>

                    {/* Clean link (no button style) */}
                    <div className="mt-5">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-black underline underline-offset-4 hover:text-blue-600 transition-colors"
                      >
                        <span>Start Step {stepNum}</span>
                        <svg
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 8H13M13 8L9 4M13 8L9 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/5 space-y-3">
                    {stepHighlights[idx]?.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-3">
                        <BlueCheckBadge />
                        <span className="text-sm sm:text-[14.5px] text-black/85 font-normal">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FINAL CTA */}
      <FinalCta
        title="Ready to align AI with your business strengths and growth ambitions?"
        description="Start with a focused 15-minute conversation with our engineering team. We'll explore your workflows and map out a clear, practical path to deployment."
        buttonText="Start a Conversation"
        buttonHref="/contact"
      />
    </div>
  );
}
