"use client";

import Link from "next/link";
import { homeContent } from "@/data/siteContent";
import SectionEyebrow from "./SectionEyebrow";

/* Bespoke SVG Step Icons matching the clean vector aesthetic */
function SvgInboundInquiry({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2.5 3C1.67157 3 1 3.67157 1 4.5V10.5C1 11.3284 1.67157 12 2.5 12H4.5V14.5L7.5 12H13.5C14.3284 12 15 11.3284 15 10.5V4.5C15 3.67157 14.3284 3 13.5 3H2.5Z" />
      <circle cx="5" cy="7.5" r="1" fill="white" />
      <circle cx="8" cy="7.5" r="1" fill="white" />
      <circle cx="11" cy="7.5" r="1" fill="white" />
    </svg>
  );
}

function SvgResearchQualification({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 10L14.5 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6.5 4.5V8.5M4.5 6.5H8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function SvgCrmCalendar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3.5 2C2.67 2 2 2.67 2 3.5V13.5C2 14.33 2.67 15 3.5 15H12.5C13.33 15 14 14.33 14 13.5V3.5C14 2.67 13.33 2 12.5 2H11V1H9V2H7V1H5V2H3.5ZM3.5 5H12.5V13.5H3.5V5Z" />
      <path d="M5.5 9L7.5 11L10.5 7.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function SvgUserPrompt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 1L9.2 5.2L13.5 6.5L9.2 7.8L8 12L6.8 7.8L2.5 6.5L6.8 5.2L8 1Z" />
      <circle cx="12.5" cy="12.5" r="1.5" />
    </svg>
  );
}

function SvgKnowledgeDatabase({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <ellipse cx="8" cy="4" rx="6" ry="2" fill="currentColor" fillOpacity="0.4" />
      <path d="M2 4V8C2 9.1 4.7 10 8 10C11.3 10 14 9.1 14 8V4" />
      <path d="M2 8V12C2 13.1 4.7 14 8 14C11.3 14 14 13.1 14 12V8" />
    </svg>
  );
}

function SvgGuidedAction({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <rect x="2" y="2" width="4" height="4" rx="1" />
      <rect x="10" y="2" width="4" height="4" rx="1" />
      <rect x="6" y="10" width="4" height="4" rx="1" />
      <path d="M4 6V8H12V6M8 8V10" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function SvgDocumentCapture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3 2C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V6L10 2H3Z" />
      <path d="M5 8H11M5 10.5H9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SvgFastExtraction({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9 1L3 9H8L7 15L13 7H8L9 1Z" />
    </svg>
  );
}

function SvgVerifiedValidation({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="7" />
      <path d="M5 8.2L7 10.2L11 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function SvgGlobalSynthesis({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <ellipse cx="8" cy="8" rx="2.5" ry="6" />
      <line x1="2" y1="8" x2="14" y2="8" />
    </svg>
  );
}

function SvgSystemLayers({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polygon points="8 2 14 5 8 8 2 5 8 2" fill="currentColor" fillOpacity="0.4" />
      <path d="M2 8L8 11L14 8" />
      <path d="M2 11L8 14L14 11" />
    </svg>
  );
}

function SvgExecutiveInsights({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polyline points="14 4 9 9 6 6 2 10" />
      <polyline points="10 4 14 4 14 8" fill="currentColor" />
    </svg>
  );
}

/* Reusable tactile film grain overlay matching Section 2 */
function CategoryGrainOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-70 mix-blend-overlay z-[1]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.58' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        backgroundSize: "160px 160px",
      }}
    />
  );
}

/* Pre-computed concentric wavy contour rings matching Final CTA section aesthetic */
const CTA_WAVY_RINGS: string[] = (() => {
  const cx = 320;
  const cy = 90;
  const radii = [68, 136, 216, 308, 412];

  return radii.map((r) => {
    const points: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * 2 * Math.PI;
      // 4-corner rounded squircle modulation
      const corner = 1 + 0.08 * Math.cos(4 * angle);
      // High-frequency acoustic ripple wave (32 oscillations)
      const wave = Math.sin(32 * angle) * (1.6 + (r / 220) * 1.8);
      const radius = r * corner + wave;
      const x = (cx + radius * Math.cos(angle)).toFixed(1);
      const y = (cy + radius * Math.sin(angle)).toFixed(1);
      points.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
    }
    points.push("Z");
    return points.join(" ");
  });
})();

/* CTA section signature topographic line shapes anchored to the right side */
function CtaTopographicWatermark() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMaxYMid slice"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Subtle coordinate crosshair axes */}
        <g stroke="white" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 4">
          <line x1="320" y1="0" x2="320" y2="180" />
          <line x1="0" y1="90" x2="320" y2="90" />
          <line x1="160" y1="0" x2="320" y2="90" strokeOpacity="0.18" />
          <line x1="160" y1="180" x2="320" y2="90" strokeOpacity="0.18" />
        </g>

        {/* Concentric Wavy Ripple Shapes */}
        <g fill="none" stroke="white" strokeWidth="1.15">
          {CTA_WAVY_RINGS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              strokeOpacity={0.44 + (idx % 2 === 0 ? 0.2 : 0.08)}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}


/* Distinct, elegant pastel colorways for each architecture category card */
const ARCHITECTURE_THEMES: Record<
  string,
  {
    bg: string;
    text: string;
    iconColor: string;
  }
> = {
  revenue: {
    bg: "bg-[#F3EFFE]", // Soft periwinkle/lavender
    text: "text-[#4338CA]", // Deep indigo
    iconColor: "text-[#4F46E5]",
  },
  "saas-copilot": {
    bg: "bg-[#EFF6FF]", // Soft ice blue / sky
    text: "text-[#0284C7]", // Deep cobalt blue
    iconColor: "text-[#0284C7]",
  },
  "document-finance": {
    bg: "bg-[#F0FDF4]", // Soft sage / mint
    text: "text-[#15803D]", // Deep forest emerald
    iconColor: "text-[#16A34A]",
  },
  "decision-intelligence": {
    bg: "bg-[#FFFBEB]", // Soft champagne amber
    text: "text-[#B45309]", // Deep bronze amber
    iconColor: "text-[#D97706]",
  },
};

/* Bespoke icon pairings for each architecture step */
const ARCHITECTURE_STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>[]> = {
  revenue: [SvgInboundInquiry, SvgResearchQualification, SvgCrmCalendar],
  "saas-copilot": [SvgUserPrompt, SvgKnowledgeDatabase, SvgGuidedAction],
  "document-finance": [SvgDocumentCapture, SvgFastExtraction, SvgVerifiedValidation],
  "decision-intelligence": [SvgGlobalSynthesis, SvgSystemLayers, SvgExecutiveInsights],
};

export default function AiAutomation() {
  const { architectures } = homeContent;

  return (
    <section
      id="workflows"
      aria-labelledby="automation-heading"
      className="relative isolate overflow-x-clip bg-[#FDFCFC] pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-24 text-black"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Header: Centered Eyebrow, Heading, Description & Action Button */}
        <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-16">
          <SectionEyebrow>{architectures.eyebrow}</SectionEyebrow>
          <h2
            id="automation-heading"
            className="text-3xl font-normal leading-[1.2] tracking-tight text-black sm:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
          >
            {architectures.headline}
          </h2>
          <p
            id="automation-description"
            className="mt-4 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-slate-600 font-normal"
          >
            Autonomous multi-step workflows that coordinate actions across your CRM, databases, team channels, and customer touchpoints with millisecond speed.
          </p>

          {/* Action Button: Routed to /contact */}
          <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              id="automation-cta"
              href="/contact"
              className="btn-primary inline-flex items-center justify-center rounded-full bg-black px-6 sm:px-7 py-3 sm:py-3.5 text-[15px] sm:text-base font-medium text-white transition-all hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5 shadow-md cursor-pointer"
              style={{ color: "#ffffff" }}
            >
              <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                Book an AI Architecture Call
              </span>
            </Link>
          </div>
        </div>

        {/* Stacked Horizontal Architecture Cards (Matching Uploaded Reference Design) */}
        <div className="mt-12 lg:mt-16 flex flex-col gap-5 sm:gap-6">
          {architectures.items.map((item) => {
            const theme = ARCHITECTURE_THEMES[item.id] || ARCHITECTURE_THEMES.revenue;
            const stepIcons = ARCHITECTURE_STEP_ICONS[item.id] || [SvgInboundInquiry, SvgResearchQualification, SvgVerifiedValidation];

            return (
              <div
                key={item.id}
                className="rounded-[24px] sm:rounded-[28px] bg-white border border-black/[0.07] p-3 sm:p-3.5 lg:p-4 shadow-none flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 lg:gap-7"
              >
                {/* Left Block: Enlarged Pastel Box with Grain & CTA Topographic Line Shape */}
                <div
                  className={`w-full sm:w-[260px] md:w-[280px] lg:w-[300px] shrink-0 self-stretch min-h-[125px] sm:min-h-[145px] rounded-[18px] sm:rounded-[22px] p-5 sm:p-6 flex items-center relative overflow-hidden select-none border border-white/60 ${theme.bg}`}
                >
                  <CategoryGrainOverlay />
                  {/* CTA section signature wavy contour lines anchored to the right side */}
                  <CtaTopographicWatermark />
                  <h3 className={`relative z-10 text-lg sm:text-[19px] md:text-[20px] font-medium leading-[1.25] tracking-tight ${theme.text}`}>
                    {item.id === "decision-intelligence" ? (
                      <>
                        Internal Decision
                        <br />
                        Intelligence
                      </>
                    ) : (
                      item.category
                    )}
                  </h3>
                </div>

                {/* Right Block: Descriptive Paragraph & Oval Step Badges */}
                <div className="flex-1 flex flex-col justify-center text-left py-2 px-1 sm:px-2">
                  <p className="text-[14px] sm:text-[15px] lg:text-[15.5px] leading-[1.65] text-[#3d3d3d] font-normal">
                    {item.description}
                  </p>

                  {/* Flow Step Pills (Matching Reference Oval Badges with Icons) */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-2.5">
                    {item.steps.map((step, idx) => {
                      const IconComponent = stepIcons[idx] || SvgVerifiedValidation;

                      return (
                        <div
                          key={step}
                          className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-3.5 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[13px] font-medium text-[#374151]"
                        >
                          <IconComponent className={`h-3.5 w-3.5 shrink-0 ${theme.iconColor}`} />
                          <span>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
