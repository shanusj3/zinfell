import type { Metadata } from "next";
import Link from "next/link";
import { productsContent } from "@/data/siteContent";
import FinalCta from "@/app/components/FinalCta";
import SectionEyebrow from "@/app/components/SectionEyebrow";
import CtaButton from "@/app/components/CtaButton";

function GeometricRosette() {
  return (
    <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-8 sm:h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="11" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
      <circle cx="20" cy="20" r="6.5" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.85)" strokeWidth="1" strokeDasharray="2 2" />
      <path
        d="M20 6.5 C21.8 9.5 24 9.5 27 8 C28 11.2 30.2 12.2 33.2 13.2 C32.2 16.2 33.2 18.5 34.8 20 C33.2 21.5 32.2 23.8 33.2 26.8 C30.2 27.8 28 28.8 27 32 C24 30.5 21.8 30.5 20 33.5 C18.2 30.5 16 30.5 13 32 C12 28.8 9.8 27.8 6.8 26.8 C7.8 23.8 6.8 21.5 5.2 20 C6.8 18.5 7.8 16.2 6.8 13.2 C9.8 12.2 12 11.2 13 8 C16 9.5 18.2 9.5 20 6.5 Z"
        fill="rgba(255,255,255,0.26)"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GeometricStar() {
  return (
    <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-8 sm:h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="8" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
      <polygon
        points="20,6.5 23.8,14.5 32.5,14.5 25.8,19.5 28.5,27.5 20,22.8 11.5,27.5 14.2,19.5 7.5,14.5 16.2,14.5"
        fill="rgba(255,255,255,0.28)"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="3" fill="rgba(255,255,255,0.9)" />
    </svg>
  );
}

function GeometricMandala() {
  return (
    <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-8 sm:h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="11" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
      <path
        d="M20 7.5 Q23.5 12 28.5 8.5 Q27.5 14.8 33 17 Q28.8 20 32 25.5 Q25.5 25.5 24.5 32 Q20 28.5 15.5 32 Q14.5 25.5 8 25.5 Q11.2 20 7 17 Q12.5 14.8 11.5 8.5 Q16.5 12 20 7.5 Z"
        fill="rgba(255,255,255,0.28)"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="4.5" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.85)" strokeWidth="1" />
    </svg>
  );
}

const ZEVIODESK_HIGHLIGHT_CARDS = [
  {
    title: "Digital Job Intake",
    description: "30-second intake with IMEI/serial and condition tracking",
    gradient: "radial-gradient(circle at 35% 30%, #c7d2fe 0%, #818cf8 45%, #4338ca 100%)",
    icon: <GeometricRosette />,
  },
  {
    title: "Automated Updates",
    description: "Real-time customer status updates across every repair stage",
    gradient: "radial-gradient(circle at 35% 30%, #fecdd3 0%, #fb7185 45%, #be123c 100%)",
    icon: <GeometricStar />,
  },
  {
    title: "Clutter-Free Billing",
    description: "Clean, automated invoicing with warranty tracking and clear terms",
    gradient: "radial-gradient(circle at 35% 30%, #bbf7d0 0%, #34d399 45%, #047857 100%)",
    icon: <GeometricMandala />,
  },
];

export const metadata: Metadata = {
  title: productsContent.metadata.title,
  description: productsContent.metadata.description,
};

export default function ProductsPage() {
  const { zeviodesk, platforms } = productsContent;

  return (
    <div className="relative min-h-screen bg-[#FDFCFC] text-black">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        aria-labelledby="products-hero-heading"
        className="relative isolate flex flex-col justify-center overflow-hidden bg-[#FDFCFC] text-black pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
            <SectionEyebrow>
              {productsContent.hero.badge}
            </SectionEyebrow>
            <h1
              id="products-hero-heading"
              className="text-3xl font-normal leading-[1.18] tracking-tight text-[#1f1f1f] sm:text-4xl lg:text-[2.75rem]"
            >
              {productsContent.hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-[14px] leading-[1.6] text-[#3d3d3d] sm:text-[14.5px] lg:text-[15.5px]">
              {productsContent.hero.subheadline}
            </p>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP OPERATIONS SAAS: ZEVIODESK */}
      <section id="zeviodesk" className="py-16 sm:py-20 lg:py-24 border-t border-black/5 bg-[#FDFCFC]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center space-y-3">
            <SectionEyebrow>
              {zeviodesk.badge}
            </SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-black">
              {zeviodesk.headline}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-black/75 font-normal pt-2 max-w-2xl">
              {zeviodesk.description}
            </p>
          </div>

          {/* Highlights List - 3 Cards without shadow or hover elevation */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {ZEVIODESK_HIGHLIGHT_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="relative flex items-center gap-3.5 sm:gap-4 rounded-[22px] bg-white p-4.5 sm:p-5 border border-black/[0.08] text-left"
              >
                {/* Left Squircle Icon Box with Grain */}
                <div
                  className="relative flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-[18px] sm:rounded-[20px] border border-white/35"
                  style={{ background: card.gradient }}
                >
                  {/* Noise grain overlay on top of color */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter-${idx}'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter-${idx})'/%3E%3C/svg%3E")`,
                      backgroundSize: "110px 110px",
                    }}
                  />
                  <div className="relative z-10">
                    {card.icon}
                  </div>
                </div>

                {/* Right Text Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] sm:text-[15px] font-semibold text-[#181C26] tracking-tight leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[12px] sm:text-[12.5px] leading-[1.45] text-slate-500 font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Interactive Preview Box - Increased Height */}
          <div
            className="relative mt-10 sm:mt-12 overflow-hidden rounded-2xl sm:rounded-[28px] px-6 sm:px-10 py-16 sm:py-20 lg:py-24 text-center flex flex-col items-center justify-center min-h-[420px] sm:min-h-[480px] select-none"
            style={{
              background: "linear-gradient(to bottom, #13121e 0%, #a5bbfc 116.55%)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none z-[1] opacity-60 mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                backgroundSize: "140px 140px",
              }}
            />
            <div className="relative z-10 flex flex-col items-center max-w-2xl">
              <h3 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal text-white tracking-tight leading-snug">
                Experience ZevioDesk for Your Business
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-white/80 leading-relaxed font-normal">
                Deploy streamlined repair tracking, warranty management, and automated invoicing.
              </p>
              <div className="mt-8 sm:mt-10">
                <CtaButton
                  variant="white"
                  href="https://zeviodesk.com/"
                  external
                >
                  Launch ZevioDesk
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPECIALIZED AI PLATFORMS */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#FDFCFC] border-t border-black/5">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
            <SectionEyebrow>
              {platforms.eyebrow}
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              Domain-focused generative platforms engineered for reliability and safety.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {platforms.items.map((platform) => (
              <div
                key={platform.id}
                className="rounded-3xl bg-white p-7 sm:p-8 border border-black/[0.08] flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="mb-4 sm:mb-5">
                    <span className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-black">
                      {platform.number}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold block mb-2">
                    {platform.audience}
                  </span>

                  <h3 className="text-xl font-normal tracking-tight text-black">
                    {platform.name}
                  </h3>

                  <p className="mt-3 text-xs sm:text-[14px] leading-relaxed text-black/70 font-normal">
                    {platform.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-black underline underline-offset-4"
                  >
                    <span>Request Platform Access</span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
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
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNER WITH US CTA */}
      <FinalCta
        title={productsContent.partner.headline}
        description={productsContent.partner.copy}
        buttonText={productsContent.partner.cta.label}
        buttonHref={productsContent.partner.cta.href}
      />
    </div>
  );
}
