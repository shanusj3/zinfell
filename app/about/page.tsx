import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { aboutContent } from "@/data/siteContent";
import FinalCta from "@/app/components/FinalCta";
import SectionEyebrow from "@/app/components/SectionEyebrow";

export const metadata: Metadata = {
  title: aboutContent.metadata.title,
  description: aboutContent.metadata.description,
};

function SparkleIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 mt-0.5"
      aria-hidden="true"
    >
      <path
        d="M10 0C10.7 5.3 14.7 9.3 20 10C14.7 10.7 10.7 14.7 10 20C9.3 14.7 5.3 10.7 0 10C5.3 9.3 9.3 5.3 10 0Z"
        fill="url(#sparkleGrad)"
      />
      <defs>
        <linearGradient id="sparkleGrad" x1="0" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function AboutPage() {
  const principleStyles = [
    {
      bg: "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #EDE9FE 60%, #DDD6FE 100%)",
      icon: (
        <svg width="34" height="34" viewBox="0 0 103 100" fill="none" className="drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
          <path
            d="M100.957 36.3399C97.8571 26.6865 91.6985 20.0332 77.9358 24.4532C74.7345 25.4812 71.4051 27.0225 68.2171 28.8972C69.0265 25.2879 69.4771 21.6479 69.4771 18.2852C69.4771 3.83054 61.2585 -0.00012207 51.1198 -0.00012207C40.9811 -0.00012207 32.7625 3.83054 32.7625 18.2852C32.7625 21.4532 33.1585 24.8705 33.8825 28.2732C30.8931 26.4919 27.7851 25.0172 24.7851 23.9972C11.1011 19.3425 4.82913 25.8905 1.5638 35.4879C-1.7002 45.0865 -0.721542 54.1012 12.9625 58.7559C16.1465 59.8385 19.7385 60.5852 23.4158 60.9799C20.6145 63.3945 18.0825 66.0505 16.0785 68.7505C7.46246 80.3559 11.7785 88.3305 19.9185 94.3732C28.0598 100.416 36.9411 102.24 45.5571 90.6345C47.5611 87.9345 49.3705 84.7425 50.8718 81.3612C52.3131 84.7679 54.0678 87.9892 56.0251 90.7239C64.4411 102.476 73.3531 100.804 81.5958 94.9012C89.8385 88.9985 94.2905 81.0999 85.8745 69.3479C83.9171 66.6145 81.4318 63.9159 78.6718 61.4532C82.3545 61.1212 85.9598 60.4359 89.1611 59.4079C102.924 54.9892 104.057 45.9932 100.957 36.3399Z"
            fill="#C7D2FE"
            fillOpacity="0.45"
            stroke="#6366F1"
            strokeOpacity="0.75"
            strokeWidth="2.5"
          />
        </svg>
      ),
    },
    {
      bg: "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #FFE4E6 60%, #FECDD3 100%)",
      icon: (
        <svg width="34" height="34" viewBox="0 0 93 106" fill="none" className="drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
          <path
            d="M71.8689 52.6381C83.4636 44.9554 95.0249 32.0127 91.7383 26.3194C88.4516 20.6274 71.4623 24.1674 59.0116 30.3674C58.1543 16.4847 52.7263 0.000724792 46.1529 0.000724792C39.5796 0.000724792 34.1516 16.4847 33.2956 30.3674C20.8449 24.1674 3.85426 20.6274 0.567597 26.3194C-2.71907 32.0127 8.84226 44.9554 20.4369 52.6381C8.84226 60.3207 -2.71907 73.2647 0.567597 78.9567C3.85426 84.6501 20.8449 81.1087 33.2956 74.9087C34.1516 88.7914 39.5796 105.275 46.1529 105.275C52.7263 105.275 58.1543 88.7914 59.0116 74.9087C71.4623 81.1087 88.4516 84.6501 91.7383 78.9567C95.0249 73.2647 83.4636 60.3207 71.8689 52.6381Z"
            fill="#FDA4AF"
            fillOpacity="0.45"
            stroke="#F43F5E"
            strokeOpacity="0.75"
            strokeWidth="2.5"
          />
        </svg>
      ),
    },
    {
      bg: "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #DCFCE7 60%, #BBF7D0 100%)",
      icon: (
        <svg width="34" height="34" viewBox="0 0 116 112" fill="none" className="drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
          <path
            d="M57.557 5.07327C67.7157 -4.92406 84.9237 0.666603 87.2677 14.7266C101.362 12.6106 111.997 27.2479 105.629 39.9999C118.276 46.5719 118.276 64.6653 105.629 71.2386C111.997 83.9906 101.362 98.6279 87.2677 96.5119C84.9237 110.571 67.7157 116.161 57.557 106.165C47.397 116.161 30.1903 110.571 27.8463 96.5119C13.7517 98.6279 3.117 83.9906 9.485 71.2386C-3.16167 64.6653 -3.16167 46.5719 9.485 39.9999C3.117 27.2479 13.7517 12.6106 27.8463 14.7266C30.1903 0.666603 47.397 -4.92406 57.557 5.07327Z"
            fill="#86EFAC"
            fillOpacity="0.45"
            stroke="#10B981"
            strokeOpacity="0.75"
            strokeWidth="3"
          />
        </svg>
      ),
    },
    {
      bg: "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #FEF3C7 60%, #FDE68A 100%)",
      icon: (
        <svg width="34" height="34" viewBox="0 0 86 86" fill="none" className="drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
          <path
            d="M85.432 34.9903C84.3 28.6943 81.8133 22.8717 78.2787 17.833C67.1573 27.2957 54.4573 35.8237 52.0133 33.3797C49.5707 30.937 58.092 18.245 67.5507 7.12633C62.4907 3.59299 56.6467 1.11433 50.328 -0.000343323C49.16 14.585 46.204 29.665 42.74 29.665C39.276 29.665 36.32 14.585 35.152 -0.000343323C28.8093 1.11832 22.944 3.61166 17.872 7.16766C27.3893 18.3263 36.012 31.1397 33.556 33.5957C31.1013 36.0503 18.2973 27.433 7.13999 17.9197C3.58666 23.013 1.10133 28.901 0 35.2663C14.64 36.4237 29.8413 39.3903 29.8413 42.8677C29.8413 46.3423 14.6773 49.305 0.0533345 50.4663C1.2 56.8197 3.72667 62.6903 7.31733 67.7597C18.4827 58.233 31.3147 49.5943 33.772 52.0517C36.2253 54.505 27.624 67.2903 18.12 78.441C23.216 81.9597 29.0987 84.4103 35.4533 85.4863C36.6173 70.8837 39.5773 55.7663 43.0453 55.7663C46.5053 55.7663 49.4573 70.809 50.628 85.3783C56.936 84.2197 62.7627 81.6983 67.7987 78.129C58.328 67.001 49.7827 54.2823 52.2293 51.837C54.6707 49.3957 67.3427 57.901 78.4547 67.3503C81.9533 62.2877 84.3973 56.4477 85.4853 50.141C70.9387 48.9663 55.944 46.017 55.944 42.5637C55.944 39.113 70.9013 36.1677 85.432 34.9903Z"
            fill="#FDE68A"
            fillOpacity="0.5"
            stroke="#F59E0B"
            strokeOpacity="0.75"
            strokeWidth="2.5"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#FDFCFC] text-black">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        aria-labelledby="about-hero-heading"
        className="relative isolate flex flex-col items-center justify-center overflow-hidden bg-[#FDFCFC] text-black pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16 flex flex-col items-center text-center">
          <SectionEyebrow>
            {aboutContent.hero.badge}
          </SectionEyebrow>

          <h1
            id="about-hero-heading"
            className="max-w-3xl text-2xl font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
            style={{ color: "#1f1f1f" }}
          >
            {aboutContent.hero.headline}
          </h1>

          <p
            id="about-hero-description"
            className="mt-6 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#3d3d3d] font-normal"
            style={{ color: "#3d3d3d" }}
          >
            {aboutContent.hero.subheadline}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              id="about-hero-cta-primary"
              href="/contact"
              className="btn-primary inline-flex items-center justify-center rounded-full bg-black px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-white transition-colors hover:bg-slate-800 shadow-sm"
              style={{ color: "#ffffff" }}
            >
              <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                Start a Conversation
              </span>
            </Link>

            <Link
              id="about-hero-cta-secondary"
              href="/solutions"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-black transition-colors hover:bg-slate-50 shadow-xs"
              style={{ color: "#000000" }}
            >
              <span style={{ color: "#000000", WebkitTextFillColor: "#000000" }}>
                Explore Solutions
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR PHILOSOPHY */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          {/* Centered Section Header Matching Hero */}
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
            <SectionEyebrow>
              {aboutContent.philosophy.eyebrow}
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              Practical, high-precision engineering for the long term.
            </h2>
            <p className="mt-4 sm:mt-5 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#3d3d3d] font-normal">
              {aboutContent.philosophy.intro}
            </p>
          </div>

          {/* Split Block: Left Image + Right Points & Button (Matching Reference Design) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Image: Futuristic Pastel Sunrise Over Misty Dunes.avif */}
            <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full rounded-[28px] sm:rounded-[36px] overflow-hidden border border-black/[0.07] shadow-xs">
              <Image
                src="/Futuristic Pastel Sunrise Over Misty Dunes.avif"
                alt="Zinfell Engineering Philosophy"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Right Points + CTA Button */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full py-2 sm:py-4 space-y-8">
              <div className="space-y-6 sm:space-y-8">
                {/* Point 1 */}
                <div className="flex items-start gap-4">
                  <SparkleIcon />
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-[19px] font-semibold text-black tracking-tight">
                      B2B & SaaS AI Engineering
                    </h3>
                    <p className="text-[14px] sm:text-[15px] leading-relaxed text-black/70 font-normal">
                      {aboutContent.philosophy.points[0]}
                    </p>
                  </div>
                </div>

                {/* Point 2 */}
                <div className="flex items-start gap-4">
                  <SparkleIcon />
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-[19px] font-semibold text-black tracking-tight">
                      First-Party Product Discipline
                    </h3>
                    <p className="text-[14px] sm:text-[15px] leading-relaxed text-black/70 font-normal">
                      {aboutContent.philosophy.points[1]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Full-Width Dark Pill Button */}
              <div className="pt-2 sm:pt-4">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#202124] py-3.5 sm:py-4 text-[14px] sm:text-[15px] font-medium text-white shadow-xs transition-colors hover:bg-black"
                  style={{ color: "#ffffff" }}
                >
                  <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                    Start a Conversation
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PRINCIPLES */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#FDFCFC]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mx-auto max-w-2xl flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
            <SectionEyebrow>
              CORE PRINCIPLES
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              The foundational standards behind every system we engineer.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {aboutContent.principles.map((item, idx) => {
              const style = principleStyles[idx % principleStyles.length];
              return (
                <div
                  key={item.number}
                  className="rounded-[22px] sm:rounded-[26px] bg-white p-5 sm:p-6 lg:p-7 border border-black/[0.07] flex items-center gap-4 sm:gap-5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                >
                  {/* Squircle Badge (Image part with tactile grain) */}
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-[18px] sm:rounded-[22px] shrink-0 flex items-center justify-center p-3 relative overflow-hidden border border-black/[0.04] shadow-xs"
                    style={{ background: style.bg }}
                  >
                    {/* Grain overlay on the image/badge part */}
                    <div
                      className="absolute inset-0 pointer-events-none opacity-60 mix-blend-overlay z-[1]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='badgeNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23badgeNoise)'/%3E%3C/svg%3E")`,
                        backgroundSize: "120px 120px",
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-center">
                      {style.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-[17px] lg:text-[18px] font-semibold text-black tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] sm:text-[14px] leading-relaxed text-black/65 font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <FinalCta
        title="Ready to align AI with your business strengths and growth ambitions?"
        description="Start with a focused 15-minute conversation with our engineering team. We'll explore your workflows and map out a clear, practical path to deployment."
        buttonText="Start a Conversation"
        buttonHref="/contact"
      />
    </div>
  );
}
